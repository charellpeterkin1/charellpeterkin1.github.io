
import { useState } from 'react'

import {
  Ticket,
  Search,
  ShieldAlert,
  ClipboardList,
  Clock,
  CheckCircle2,
} from 'lucide-react'

import type {
  Incident,
  IncidentState,
  ConfigurationItem,
} from '../types'

import {
  incidentStateLabels,
  priorityLabels,
  getAllowedTransitions,
  isActiveIncident,
} from '../engine/incidentEngine'

import { getRiskLevel } from '../engine/riskEngine'

interface IncidentWorkspaceProps {
  incidents: Incident[]
  configurationItems: ConfigurationItem[]
  selectedIncidentId: string | null
  onSelectIncident: (id: string) => void
  onTransitionIncident: (
    id: string,
    nextState: IncidentState,
    resolutionNotes?: string,
  ) => void
}

type IncidentFilter =
  | 'all'
  | 'active'
  | 'critical'
  | 'resolved'

const filters: {
  value: IncidentFilter
  label: string
}[] = [
  { value: 'all', label: 'All Incidents' },
  { value: 'active', label: 'Active' },
  { value: 'critical', label: 'Critical' },
  { value: 'resolved', label: 'Resolved' },
]

function formatTimestamp(timestamp: string) {
  return new Date(timestamp).toLocaleString()
}

function getActionLabel(
  currentState: IncidentState,
  nextState: IncidentState,
): string {
  if (nextState === 'in_progress') {
    if (currentState === 'resolved') {
      return 'Reopen Incident'
    }

    if (currentState === 'on_hold') {
      return 'Resume Investigation'
    }

    return 'Begin Investigation'
  }

  if (nextState === 'on_hold') {
    return 'Place On Hold'
  }

  if (nextState === 'resolved') {
    return 'Resolve Incident'
  }

  return 'Close Incident'
}

export default function IncidentWorkspace({
  incidents,
  configurationItems,
  selectedIncidentId,
  onSelectIncident,
  onTransitionIncident,
}: IncidentWorkspaceProps) {
  const [filter, setFilter] =
    useState<IncidentFilter>('all')

  const [search, setSearch] = useState('')

  const [resolutionNotes, setResolutionNotes] =
    useState('')

  const selectedIncident = incidents.find(
    (incident) =>
      incident.id === selectedIncidentId,
  )

  const activeCount = incidents.filter(
    isActiveIncident,
  ).length

  const criticalCount = incidents.filter(
    (incident) =>
      incident.priority === 1 &&
      isActiveIncident(incident),
  ).length

  const resolvedCount = incidents.filter(
    (incident) =>
      !isActiveIncident(incident),
  ).length

  const filteredIncidents = incidents
    .filter((incident) => {
      if (filter === 'active') {
        return isActiveIncident(incident)
      }

      if (filter === 'critical') {
        return (
          incident.priority === 1 &&
          isActiveIncident(incident)
        )
      }

      if (filter === 'resolved') {
        return !isActiveIncident(incident)
      }

      return true
    })
    .filter((incident) => {
      const query = search.trim().toLowerCase()

      return [
        incident.number,
        incident.shortDescription,
        incident.assignmentGroup,
        incidentStateLabels[incident.state],
      ].some((value) =>
        value.toLowerCase().includes(query),
      )
    })
    .sort(
      (a, b) =>
        new Date(b.createdAt).getTime() -
        new Date(a.createdAt).getTime(),
    )

  const selectedCI = configurationItems.find(
    (ci) =>
      ci.id === selectedIncident?.configurationItemId,
  )

  function selectIncident(id: string) {
    setResolutionNotes('')
    onSelectIncident(id)
  }

  function handleTransition(
    nextState: IncidentState,
  ) {
    if (!selectedIncident) return

    onTransitionIncident(
      selectedIncident.id,
      nextState,
      nextState === 'resolved'
        ? resolutionNotes
        : undefined,
    )

    setResolutionNotes('')
  }

  return (
    <section className="pulse-workspace">
      <div className="pulse-workspace-header">
        <Ticket size={23} />

        <div>
          <span className="pulse-panel-eyebrow">
            ITSM / INCIDENT OPERATIONS
          </span>

          <h3>Incident Workspace</h3>

          <p>
            Investigate, manage, and resolve
            simulated infrastructure incidents.
          </p>
        </div>
      </div>

      <div className="pulse-workspace-metrics">
        <div>
          <ClipboardList size={18} />
          <strong>{incidents.length}</strong>
          <span>Total Incidents</span>
        </div>

        <div>
          <Clock size={18} />
          <strong>{activeCount}</strong>
          <span>Active Incidents</span>
        </div>

        <div className="pulse-metric-critical">
          <ShieldAlert size={18} />
          <strong>{criticalCount}</strong>
          <span>Critical Incidents</span>
        </div>

        <div className="pulse-metric-resolved">
          <CheckCircle2 size={18} />
          <strong>{resolvedCount}</strong>
          <span>Resolved / Closed</span>
        </div>
      </div>

      <div className="pulse-workspace-toolbar">
        <div
          className="pulse-incident-filters"
          aria-label="Filter incidents"
        >
          {filters.map((item) => (
            <button
              key={item.value}
              type="button"
              aria-pressed={filter === item.value}
              className={
                filter === item.value
                  ? 'pulse-filter-active'
                  : ''
              }
              onClick={() =>
                setFilter(item.value)
              }
            >
              {item.label}
            </button>
          ))}
        </div>

        <div className="pulse-incident-search">
          <Search size={16} />

          <input
            type="search"
            aria-label="Search incidents"
            placeholder="Search incidents..."
            value={search}
            onChange={(event) =>
              setSearch(event.target.value)
            }
          />
        </div>
      </div>

      <div className="pulse-workspace-layout">
        <div className="pulse-incident-list">
          {filteredIncidents.length === 0 ? (
            <div className="pulse-workspace-empty">
              <ClipboardList size={32} />

              <h4>
                {incidents.length === 0
                  ? 'No incidents recorded'
                  : 'No matching incidents'}
              </h4>

              <p>
                {incidents.length === 0
                  ? 'Select a configuration item and simulate an outage to generate an incident.'
                  : 'Try changing your search or filter.'}
              </p>
            </div>
          ) : (
            filteredIncidents.map((incident) => (
              <button
                key={incident.id}
                type="button"
                aria-pressed={
                  incident.id === selectedIncidentId
                }
                className={[
                  'pulse-incident-card',
                  incident.id === selectedIncidentId
                    ? 'pulse-incident-card--selected'
                    : '',
                ].join(' ')}
                onClick={() =>
                  selectIncident(incident.id)
                }
              >
                <div className="pulse-incident-card-top">
                  <span className="pulse-incident-number">
                    {incident.number}
                  </span>

                  <span
                    className={
                      `pulse-priority ` +
                      `pulse-priority--${incident.priority}`
                    }
                  >
                    P{incident.priority}
                    {' · '}
                    {priorityLabels[incident.priority]}
                  </span>
                </div>

                <strong>
                  {incident.shortDescription}
                </strong>

                <span className="pulse-incident-group">
                  {incident.assignmentGroup}
                </span>

                <div className="pulse-incident-card-bottom">
                  <span
                    className={
                      `pulse-incident-state ` +
                      `pulse-incident-state--${incident.state}`
                    }
                  >
                    {incidentStateLabels[incident.state]}
                  </span>

                  <span>
                    Risk: {incident.riskScore}/100
                  </span>
                </div>
              </button>
            ))
          )}
        </div>

        <div className="pulse-incident-detail">
          {!selectedIncident ? (
            <div className="pulse-workspace-empty">
              <Ticket size={32} />
              <h4>Select an incident</h4>
              <p>
                Incident details and lifecycle
                actions will appear here.
              </p>
            </div>
          ) : (
            <>
              <div className="pulse-detail-heading">
                <span className="pulse-panel-eyebrow">
                  INCIDENT RECORD / {selectedIncident.number}
                </span>

                <h4>
                  {selectedIncident.shortDescription}
                </h4>

                <span
                  className={
                    `pulse-incident-state ` +
                    `pulse-incident-state--${selectedIncident.state}`
                  }
                >
                  {
                    incidentStateLabels[
                      selectedIncident.state
                    ]
                  }
                </span>
              </div>

              <div className="pulse-detail-risk">
                <span>Operational Risk Score</span>

                <strong
                  className={
                    `pulse-criticality--` +
                    getRiskLevel(
                      selectedIncident.riskScore,
                    )
                  }
                >
                  {selectedIncident.riskScore}
                  <small>/100</small>
                </strong>

                <div className="pulse-risk-track">
                  <div
                    className={
                      `pulse-risk-fill ` +
                      `pulse-risk-fill--` +
                      getRiskLevel(
                        selectedIncident.riskScore,
                      )
                    }
                    style={{
                      width:
                        `${selectedIncident.riskScore}%`,
                    }}
                  />
                </div>
              </div>

              <dl className="pulse-detail-attributes">
                <div>
                  <dt>Configuration Item</dt>
                  <dd>
                    {selectedCI?.name ?? 'Unknown'}
                  </dd>
                </div>

                <div>
                  <dt>Assignment Group</dt>
                  <dd>
                    {selectedIncident.assignmentGroup}
                  </dd>
                </div>

                <div>
                  <dt>Priority</dt>
                  <dd>
                    P{selectedIncident.priority}
                    {' — '}
                    {
                      priorityLabels[
                        selectedIncident.priority
                      ]
                    }
                  </dd>
                </div>

                <div>
                  <dt>Impact / Urgency</dt>
                  <dd>
                    {selectedIncident.impact}
                    {' / '}
                    {selectedIncident.urgency}
                  </dd>
                </div>

                <div>
                  <dt>Created</dt>
                  <dd>
                    {formatTimestamp(
                      selectedIncident.createdAt,
                    )}
                  </dd>
                </div>

                <div>
                  <dt>Last Updated</dt>
                  <dd>
                    {formatTimestamp(
                      selectedIncident.updatedAt,
                    )}
                  </dd>
                </div>
              </dl>

              <div className="pulse-detail-description">
                <h5>Risk Assessment</h5>
                <p>
                  {selectedIncident.description}
                </p>
              </div>

              <div className="pulse-affected-items">
                <h5>
                  Affected Configuration Items
                  {' ('}
                  {selectedIncident.affectedCIIds.length}
                  {')'}
                </h5>

                {selectedIncident.affectedCIIds
                  .length === 0 ? (
                  <p>No downstream CIs affected.</p>
                ) : (
                  <div>
                    {selectedIncident.affectedCIIds.map(
                      (id) => (
                        <span key={id}>
                          {configurationItems.find(
                            (ci) => ci.id === id,
                          )?.name ?? id}
                        </span>
                      ),
                    )}
                  </div>
                )}
              </div>

              {selectedIncident.resolutionNotes && (
                <div className="pulse-resolution-record">
                  <h5>Resolution Documentation</h5>

                  <p>
                    {selectedIncident.resolutionNotes}
                  </p>

                  {selectedIncident.resolvedAt && (
                    <small>
                      Resolved:{' '}
                      {formatTimestamp(
                        selectedIncident.resolvedAt,
                      )}
                    </small>
                  )}
                </div>
              )}

              {selectedIncident.state ===
                'in_progress' && (
                <div className="pulse-resolution-input">
                  <label htmlFor="pulse-resolution-notes">
                    Resolution Notes
                  </label>

                  <textarea
                    id="pulse-resolution-notes"
                    placeholder="Document the root cause and remediation actions..."
                    rows={4}
                    maxLength={2000}
                    value={resolutionNotes}
                    onChange={(event) =>
                      setResolutionNotes(
                        event.target.value,
                      )
                    }
                  />

                  <small>
                    Required before resolving an incident.
                  </small>
                </div>
              )}

              <div className="pulse-incident-actions">
                {getAllowedTransitions(
                  selectedIncident.state,
                ).map((nextState) => (
                  <button
                    key={nextState}
                    type="button"
                    className={
                      nextState === 'resolved'
                        ? 'pulse-action-resolve'
                        : 'pulse-action-default'
                    }
                    disabled={
                      nextState === 'resolved' &&
                      !resolutionNotes.trim()
                    }
                    onClick={() =>
                      handleTransition(nextState)
                    }
                  >
                    {getActionLabel(
                      selectedIncident.state,
                      nextState,
                    )}
                  </button>
                ))}
              </div>
            </>
          )}
        </div>
      </div>
    </section>
  )
}
