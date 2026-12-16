
import {
  Workflow,
  Zap,
  Network,
  ShieldAlert,
  ClipboardList,
  Users,
  CheckCircle2,
  Clock,
  Circle,
} from 'lucide-react'

import type {
  Incident,
  ConfigurationItem,
} from '../types'

interface WorkflowEngineProps {
  incident: Incident | null
  configurationItems: ConfigurationItem[]
}

type WorkflowStatus =
  | 'pending'
  | 'running'
  | 'completed'
  | 'paused'

export default function WorkflowEngine({
  incident,
  configurationItems,
}: WorkflowEngineProps) {
  const configurationItem =
    configurationItems.find(
      (ci) =>
        ci.id === incident?.configurationItemId,
    )

  const isResolved =
    incident?.state === 'resolved' ||
    incident?.state === 'closed'

  const completedStatus: WorkflowStatus =
    incident ? 'completed' : 'pending'

  const remediationStatus: WorkflowStatus =
    !incident
      ? 'pending'
      : isResolved
        ? 'completed'
        : incident.state === 'on_hold'
          ? 'paused'
          : incident.state === 'in_progress'
            ? 'running'
            : 'pending'

  const steps = [
    {
      id: 'trigger',
      name: 'Outage Detection',
      type: 'TRIGGER',
      icon: Zap,
      description:
        'Detect a simulated configuration item failure.',
      status: completedStatus,
      output: configurationItem
        ? `${configurationItem.name} outage detected`
        : null,
    },
    {
      id: 'impact',
      name: 'CMDB Impact Analysis',
      type: 'ACTION',
      icon: Network,
      description:
        'Traverse configuration item relationships and identify downstream dependencies.',
      status: completedStatus,
      output: incident
        ? `${incident.affectedCIIds.length} downstream CIs identified`
        : null,
    },
    {
      id: 'risk',
      name: 'Operational Risk Assessment',
      type: 'DECISION ACTION',
      icon: ShieldAlert,
      description:
        'Evaluate operational risk and determine incident priority.',
      status: completedStatus,
      output: incident
        ? `Risk: ${incident.riskScore}/100 | Priority: P${incident.priority}`
        : null,
    },
    {
      id: 'incident',
      name: 'Create Incident Record',
      type: 'RECORD ACTION',
      icon: ClipboardList,
      description:
        'Generate an incident with impact, urgency, priority, and affected configuration items.',
      status: completedStatus,
      output: incident
        ? `${incident.number} created`
        : null,
    },
    {
      id: 'assignment',
      name: 'Assignment Group Routing',
      type: 'ACTION',
      icon: Users,
      description:
        'Route the incident to the responsible technical support group.',
      status: completedStatus,
      output: incident
        ? `Assigned to ${incident.assignmentGroup}`
        : null,
    },
    {
      id: 'remediation',
      name: 'Remediation & Restoration',
      type: 'WAIT FOR CONDITION',
      icon: CheckCircle2,
      description:
        'Wait for investigation, resolution documentation, and simulated service restoration.',
      status: remediationStatus,
      output: !incident
        ? null
        : isResolved
          ? 'Incident resolved. Outage cleared; remaining dependencies determine service health.'
          : incident.state === 'on_hold'
            ? 'Investigation temporarily paused'
            : incident.state === 'in_progress'
              ? 'Technical investigation in progress'
              : 'Awaiting investigation',
    },
  ]

  const completedSteps = steps.filter(
    (step) => step.status === 'completed',
  ).length

  const progress = Math.round(
    (completedSteps / steps.length) * 100,
  )

  const workflowStatus = !incident
    ? 'Standby'
    : isResolved
      ? 'Completed'
      : incident.state === 'on_hold'
        ? 'Paused'
        : 'Awaiting Resolution'

  return (
    <section
      className="pulse-workflow"
      aria-label="Incident response workflow"
    >
      <div className="pulse-workflow-header">
        <Workflow size={23} />

        <div>
          <span className="pulse-panel-eyebrow">
            AUTOMATION / WORKFLOW ORCHESTRATION
          </span>

          <h3>Incident Response Flow</h3>

          <p>
            ServiceNow-inspired event-driven
            automation and incident orchestration.
          </p>
        </div>
      </div>

      <div className="pulse-workflow-body">
        <div className="pulse-workflow-summary">
          <div>
            <span>Execution Status</span>

            <strong
              className={
                isResolved
                  ? 'pulse-workflow-complete'
                  : ''
              }
            >
              {workflowStatus}
            </strong>
          </div>

          <div>
            <span>Workflow Progress</span>

            <strong>
              {completedSteps}/{steps.length}
            </strong>
          </div>
        </div>

        <div
          className="pulse-workflow-progress"
          role="progressbar"
          aria-label="Workflow completion"
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={progress}
        >
          <div
            style={{ width: `${progress}%` }}
          />
        </div>

        {incident && (
          <div className="pulse-workflow-reference">
            <span>Incident Reference</span>

            <strong>{incident.number}</strong>
          </div>
        )}

        <div className="pulse-workflow-steps">
          {steps.map((step) => {
            const Icon = step.icon

            return (
              <div
                key={step.id}
                className={
                  `pulse-workflow-step ` +
                  `pulse-workflow-step--${step.status}`
                }
              >
                <div className="pulse-workflow-marker">
                  <Icon size={18} />
                </div>

                <div className="pulse-workflow-card">
                  <div className="pulse-workflow-card-top">
                    <span className="pulse-workflow-type">
                      {step.type}
                    </span>

                    <span
                      className={
                        `pulse-workflow-status ` +
                        `pulse-workflow-status--${step.status}`
                      }
                    >
                      {step.status === 'completed' ? (
                        <CheckCircle2 size={12} />
                      ) : step.status === 'pending' ? (
                        <Circle size={12} />
                      ) : (
                        <Clock size={12} />
                      )}

                      {step.status}
                    </span>
                  </div>

                  <h4>{step.name}</h4>

                  <p>{step.description}</p>

                  {step.output && (
                    <div className="pulse-workflow-output">
                      <span>OUTPUT</span>
                      <p>{step.output}</p>
                    </div>
                  )}
                </div>
              </div>
            )
          })}
        </div>

        <div className="pulse-workflow-disclaimer">
          <Workflow size={15} />

          <p>
            This workflow visualizes locally executed
            simulation logic. It is not connected to
            a live ServiceNow Flow Designer instance.
          </p>
        </div>
      </div>
    </section>
  )
}
