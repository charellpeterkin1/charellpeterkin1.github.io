import { trackEvent } from '../services/analytics'

import { useMemo, useState } from 'react'

import {
  Activity,
  RotateCcw,
  ShieldCheck,
  AlertCircle,
  Cpu,
} from 'lucide-react'

import GuidedDemo from '../lab/components/GuidedDemo'
import CommandDashboard from '../lab/components/CommandDashboard'
import TopologyMap from '../lab/components/TopologyMap'
import CIInspector from '../lab/components/CIInspector'
import IncidentWorkspace from '../lab/components/IncidentWorkspace'
import WorkflowEngine from '../lab/components/WorkflowEngine'
import DeveloperConsole from '../lab/components/DeveloperConsole'

import {
  configurationItems,
  ciRelationships,
} from '../lab/data/mockCMDB'

import {
  createIncidentFromOutage,
  transitionIncident,
  calculateInfrastructureStatus,
  calculateDashboardMetrics,
  isActiveIncident,
  incidentStateLabels,
} from '../lab/engine/incidentEngine'

import type {
  Incident,
  IncidentState,
  SystemEvent,
} from '../lab/types'

import '../styles/EngineeringLab.css'

function createEvent(
  source: SystemEvent['source'],
  level: SystemEvent['level'],
  message: string,
): SystemEvent {
  return {
    id: crypto.randomUUID(),
    timestamp: new Date().toISOString(),
    source,
    level,
    message,
  }
}

function initializeEvents(): SystemEvent[] {
  return [
    createEvent(
      'SYSTEM',
      'success',
      'PULSE Command Center initialized.',
    ),
    createEvent(
      'CMDB',
      'info',
      `${configurationItems.length} configuration items and ${ciRelationships.length} relationships loaded.`,
    ),
    createEvent(
      'SYSTEM',
      'info',
      'Local simulation environment ready.',
    ),
  ]
}

export default function EngineeringLab() {
  const [incidents, setIncidents] =
    useState<Incident[]>([])

  const [events, setEvents] =
    useState<SystemEvent[]>(initializeEvents)

  const [selectedCIId, setSelectedCIId] =
    useState<string | null>('ci-007')

  const [
    selectedIncidentId,
    setSelectedIncidentId,
  ] = useState<string | null>(null)

  const [error, setError] = useState('')

  const [demoIncidentId, setDemoIncidentId] =
    useState<string | null>(null)

  const demoIncident =
    incidents.find(
      (incident) => incident.id === demoIncidentId,
    ) ?? null

  const currentCIs = useMemo(
    () =>
      calculateInfrastructureStatus(
        configurationItems,
        ciRelationships,
        incidents,
      ),
    [incidents],
  )

  const metrics = useMemo(
    () =>
      calculateDashboardMetrics(
        currentCIs,
        incidents,
      ),
    [currentCIs, incidents],
  )

  const selectedIncident =
    incidents.find(
      (incident) =>
        incident.id === selectedIncidentId,
    ) ?? null

  const hasActiveIncident = incidents.some(
    (incident) =>
      incident.configurationItemId ===
        selectedCIId &&
      isActiveIncident(incident),
  )

  function appendEvents(
    newEvents: SystemEvent[],
  ) {
    setEvents((previous) =>
      [...previous, ...newEvents].slice(-250),
    )
  }

  function reportError(caught: unknown) {
    const message =
      caught instanceof Error
        ? caught.message
        : 'An unexpected simulation error occurred.'

    setError(message)

    appendEvents([
      createEvent('SYSTEM', 'error', message),
    ])
  }

  function handleSelectCI(ciId: string) {
    setSelectedCIId(ciId)
    setError('')
  }

  function handleSelectIncident(id: string) {
    setSelectedIncidentId(id)
    setError('')

    const incident = incidents.find(
      (item) => item.id === id,
    )

    if (incident) {
      setSelectedCIId(
        incident.configurationItemId,
      )
    }
  }

  function handleSimulateOutage(ciId: string) {
    try {
      setError('')

      const incident = createIncidentFromOutage(
        ciId,
        configurationItems,
        ciRelationships,
        incidents,
      )

      const ci = configurationItems.find(
        (item) => item.id === ciId,
      )

      setIncidents((previous) => [
        ...previous,
        incident,
      ])

      setSelectedCIId(ciId)
      setSelectedIncidentId(incident.id)

      appendEvents([
        createEvent(
          'CMDB',
          'error',
          `${ci?.name ?? ciId}: simulated infrastructure outage detected.`,
        ),

        createEvent(
          'CMDB',
          'warning',
          `Dependency analysis identified ${incident.affectedCIIds.length} affected downstream CIs.`,
        ),

        createEvent(
          'RISK_ENGINE',
          'info',
          `Operational risk calculated: ${incident.riskScore}/100.`,
        ),

        createEvent(
          'BUSINESS_RULE',
          'success',
          `Priority calculated: P${incident.priority}. Impact: ${incident.impact}, Urgency: ${incident.urgency}.`,
        ),

        createEvent(
          'INCIDENT',
          'success',
          `${incident.number} created successfully.`,
        ),

        createEvent(
          'WORKFLOW',
          'success',
          `Incident assigned to ${incident.assignmentGroup}.`,
        ),

        createEvent(
          'WORKFLOW',
          'info',
          'Awaiting technical investigation and remediation.',
        ),
      ])
      trackEvent('outage_simulated', {
        configuration_item: ciId,
        risk_score: incident.riskScore,
        priority: incident.priority,
        affected_ci_count: incident.affectedCIIds.length,
      })

      return incident
    } catch (caught) {
      reportError(caught)
      return null
    }
  }

  function handleTransitionIncident(
    id: string,
    nextState: IncidentState,
    resolutionNotes?: string,
  ) {
    try {
      setError('')

      const incident = incidents.find(
        (item) => item.id === id,
      )

      if (!incident) {
        throw new Error(
          'Incident record not found.',
        )
      }

      if (
        incident.state === 'resolved' &&
        nextState === 'in_progress'
      ) {
        const duplicate = incidents.some(
          (item) =>
            item.id !== incident.id &&
            item.configurationItemId ===
              incident.configurationItemId &&
            isActiveIncident(item),
        )

        if (duplicate) {
          throw new Error(
            'Cannot reopen this incident while another active incident exists for the same configuration item.',
          )
        }
      }

      const updatedIncident =
        transitionIncident(
          incident,
          nextState,
          resolutionNotes,
        )

      const updatedIncidents = incidents.map(
        (item) =>
          item.id === id
            ? updatedIncident
            : item,
      )

      setIncidents(updatedIncidents)

      const newEvents: SystemEvent[] = [
        createEvent(
          'INCIDENT',
          'success',
          `${incident.number}: ${incidentStateLabels[incident.state]} → ${incidentStateLabels[nextState]}.`,
        ),
      ]

      if (nextState === 'resolved') {
        const updatedCIs =
          calculateInfrastructureStatus(
            configurationItems,
            ciRelationships,
            updatedIncidents,
          )

        const updatedMetrics =
          calculateDashboardMetrics(
            updatedCIs,
            updatedIncidents,
          )

        newEvents.push(
          createEvent(
            'WORKFLOW',
            'success',
            'Resolution documentation accepted.',
          ),

          createEvent(
            'CMDB',
            'success',
            `Infrastructure health recalculated: ${updatedMetrics.serviceHealth}%.`,
          ),

          createEvent(
            'WORKFLOW',
            'success',
            `${incident.number} remediation workflow completed.`,
          ),
        )
      }

      if (
        incident.state === 'resolved' &&
        nextState === 'in_progress'
      ) {
        newEvents.push(
          createEvent(
            'CMDB',
            'warning',
            'Simulated outage reactivated following incident reopening.',
          ),
        )
      }

      if (nextState === 'on_hold') {
        newEvents.push(
          createEvent(
            'WORKFLOW',
            'warning',
            'Remediation workflow paused.',
          ),
        )
      }

      if (nextState === 'closed') {
        newEvents.push(
          createEvent(
            'WORKFLOW',
            'success',
            'Incident lifecycle completed.',
          ),
        )
      }

      appendEvents(newEvents)

      trackEvent('incident_transition', {
        previous_state: incident.state,
        next_state: nextState,
        priority: updatedIncident.priority,
      })

      if (nextState === 'resolved') {
        trackEvent('incident_resolved', {
          priority: updatedIncident.priority,
          risk_score: updatedIncident.riskScore,
          affected_ci_count:
            updatedIncident.affectedCIIds.length,
        })
      }
    } catch (caught) {
      reportError(caught)
    }
  }

  function launchGuidedDemo() {
    const existingIncident = incidents.find(
      (incident) =>
        incident.configurationItemId === 'ci-007' &&
        isActiveIncident(incident),
    )

    if (existingIncident) {
      setDemoIncidentId(existingIncident.id)
      handleSelectIncident(existingIncident.id)

      trackEvent('guided_demo_launch', {
        scenario: 'database_outage',
        reused_incident: true,
      })

      return
    }

    const incident = handleSimulateOutage('ci-007')

    if (incident) {
      setDemoIncidentId(incident.id)

      trackEvent('guided_demo_launch', {
        scenario: 'database_outage',
        reused_incident: false,
      })
    }
  }

  function investigateGuidedDemo() {
    if (!demoIncident) return

    handleSelectIncident(demoIncident.id)

    handleTransitionIncident(
      demoIncident.id,
      'in_progress',
    )
  }

  function resolveGuidedDemo() {
    if (!demoIncident) return

    handleSelectIncident(demoIncident.id)

    handleTransitionIncident(
      demoIncident.id,
      'resolved',
      'Guided simulation: database availability restored, service dependencies validated, and infrastructure health recalculated.',
    )
  }

  function resetSimulation() {
    setDemoIncidentId(null)
    setIncidents([])
    setEvents(initializeEvents())
    setSelectedCIId('ci-007')
    setSelectedIncidentId(null)
    setError('')
  }

  return (
    <section
      id="engineering-lab"
      className="engineering-lab"
    >
      <div className="engineering-lab-container">
        <div className="engineering-lab-intro">
          <div className="engineering-lab-eyebrow">
            <Cpu size={16} />
            INTERACTIVE ENGINEERING LAB
          </div>

          <h2>
            PULSE
            <span> Command Center</span>
          </h2>

          <p className="engineering-lab-subtitle">
            Enterprise Service Intelligence
            &amp; Incident Management
          </p>

          <p className="engineering-lab-description">
            An interactive ServiceNow-inspired
            engineering simulation combining CMDB
            dependency mapping, ITSM incident
            management, operational risk analysis,
            and automated workflow orchestration.
          </p>
        </div>

        <div className="pulse-command-shell">
          <div className="pulse-command-header">
            <div className="pulse-command-identity">
              <div className="pulse-command-logo">
                <Activity size={25} />
              </div>

              <div>
                <h3>PULSE COMMAND CENTER</h3>
                <span>
                  Enterprise Operations Platform
                  / v1.0
                </span>
              </div>
            </div>

            <div className="pulse-command-controls">
              <span className="pulse-system-online">
                <i />
                SIMULATION ONLINE
              </span>

              <button
                type="button"
                className="pulse-reset-button"
                onClick={resetSimulation}
              >
                <RotateCcw size={15} />
                Reset Simulation
              </button>
            </div>
          </div>

          <div className="pulse-command-guide">
            <ShieldCheck size={21} />

            <div>
              <strong>
                Explore the incident response lifecycle
              </strong>

              <p>
                Select a configuration item,
                simulate an outage, investigate the
                generated incident, and document
                its resolution. Watch infrastructure
                health and workflow status update
                in real time.
              </p>
            </div>
          </div>

          {error && (
            <div
              className="pulse-command-error"
              role="alert"
            >
              <AlertCircle size={18} />
              <span>{error}</span>

              <button
                type="button"
                onClick={() => setError('')}
              >
                Dismiss
              </button>
            </div>
          )}

          <GuidedDemo
            incident={demoIncident}
            onLaunch={launchGuidedDemo}
            onInvestigate={investigateGuidedDemo}
            onResolve={resolveGuidedDemo}
            onDismiss={() => setDemoIncidentId(null)}
          />

          <CommandDashboard metrics={metrics} />

          <div className="pulse-infrastructure-grid">
            <TopologyMap
              configurationItems={currentCIs}
              relationships={ciRelationships}
              selectedCIId={selectedCIId}
              onSelectCI={handleSelectCI}
            />

            <CIInspector
              configurationItems={currentCIs}
              relationships={ciRelationships}
              selectedCIId={selectedCIId}
              onSelectCI={handleSelectCI}
              onSimulateOutage={
                handleSimulateOutage
              }
              hasActiveIncident={hasActiveIncident}
            />
          </div>

          <IncidentWorkspace
            key={selectedIncidentId ?? 'empty'}
            incidents={incidents}
            configurationItems={currentCIs}
            selectedIncidentId={
              selectedIncidentId
            }
            onSelectIncident={
              handleSelectIncident
            }
            onTransitionIncident={
              handleTransitionIncident
            }
          />

          <div className="pulse-engineering-grid">
            <WorkflowEngine
              incident={selectedIncident}
              configurationItems={currentCIs}
            />

            <DeveloperConsole
              events={events}
              incident={selectedIncident}
              onClearEvents={() => setEvents([])}
            />
          </div>

          <div className="pulse-command-footer">
            <span>
              PULSE / ENTERPRISE ENGINEERING LAB
            </span>

            <span>
              React · TypeScript · React Flow
            </span>
          </div>
        </div>

        <p className="engineering-lab-disclaimer">
          Independent engineering demonstration.
          All configuration items, infrastructure,
          incidents, and operational data are
          fictional. This application does not
          connect to a live ServiceNow instance.
        </p>
      </div>
    </section>
  )
}
