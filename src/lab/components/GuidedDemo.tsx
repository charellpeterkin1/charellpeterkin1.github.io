
import {
  Play,
  CheckCircle2,
  Circle,
  CircleDot,
  ShieldCheck,
  ArrowRight,
  Activity,
  X,
} from 'lucide-react'

import type { Incident } from '../types'

interface GuidedDemoProps {
  incident: Incident | null
  onLaunch: () => void
  onInvestigate: () => void
  onResolve: () => void
  onDismiss: () => void
}

const demoSteps = [
  {
    title: 'Infrastructure failure',
    description:
      'Detect a production database outage and analyze CMDB dependencies.',
  },
  {
    title: 'Incident investigation',
    description:
      'Review the generated incident, operational risk, priority, and assignment group.',
  },
  {
    title: 'Service restoration',
    description:
      'Document remediation, resolve the incident, and recalculate infrastructure health.',
  },
]

export default function GuidedDemo({
  incident,
  onLaunch,
  onInvestigate,
  onResolve,
  onDismiss,
}: GuidedDemoProps) {
  const completed =
    incident?.state === 'resolved' ||
    incident?.state === 'closed'

  const currentStep = !incident
    ? 0
    : completed
      ? 3
      : incident.state === 'new'
        ? 1
        : 2

  const progress = Math.round(
    (currentStep / demoSteps.length) * 100,
  )

  return (
    <div className="pulse-demo">
      <div className="pulse-demo-header">
        <div className="pulse-demo-icon">
          <Activity size={24} />
        </div>

        <div className="pulse-demo-heading">
          <span className="pulse-panel-eyebrow">
            GUIDED ENGINEERING EXPERIENCE
          </span>

          <h3>Production Database Outage</h3>

          <p>
            Experience an enterprise incident response
            lifecycle through an interactive scenario.
          </p>
        </div>

        {incident && (
          <button
            type="button"
            className="pulse-demo-dismiss"
            onClick={onDismiss}
            aria-label="Exit guided demonstration"
          >
            <X size={18} />
          </button>
        )}
      </div>

      <div className="pulse-demo-progress">
        <div className="pulse-demo-progress-label">
          <span>Scenario progress</span>
          <strong>{progress}%</strong>
        </div>

        <div
          className="pulse-demo-progress-track"
          role="progressbar"
          aria-label="Guided demonstration progress"
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={progress}
        >
          <div
            className="pulse-demo-progress-fill"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>

      <div className="pulse-demo-steps">
        {demoSteps.map((step, index) => {
          const isComplete = index < currentStep
          const isCurrent = index === currentStep

          const StepIcon = isComplete
            ? CheckCircle2
            : isCurrent
              ? CircleDot
              : Circle

          return (
            <div
              key={step.title}
              className={[
                'pulse-demo-step',
                isComplete
                  ? 'pulse-demo-step--complete'
                  : '',
                isCurrent
                  ? 'pulse-demo-step--current'
                  : '',
              ].join(' ')}
            >
              <StepIcon size={20} />

              <div>
                <strong>{step.title}</strong>
                <p>{step.description}</p>
              </div>
            </div>
          )
        })}
      </div>

      {incident && (
        <div className="pulse-demo-incident">
          <span>INCIDENT: {incident.number}</span>
          <span>PRIORITY: P{incident.priority}</span>
          <span>RISK: {incident.riskScore}/100</span>
        </div>
      )}

      <div className="pulse-demo-actions">
        {!incident && (
          <button
            type="button"
            className="pulse-demo-button"
            onClick={onLaunch}
          >
            <Play size={17} />
            Launch Guided Demo
            <ArrowRight size={16} />
          </button>
        )}

        {incident?.state === 'new' && (
          <button
            type="button"
            className="pulse-demo-button"
            onClick={onInvestigate}
          >
            Begin Investigation
            <ArrowRight size={16} />
          </button>
        )}

        {incident?.state === 'on_hold' && (
          <button
            type="button"
            className="pulse-demo-button"
            onClick={onInvestigate}
          >
            Resume Investigation
            <ArrowRight size={16} />
          </button>
        )}

        {incident?.state === 'in_progress' && (
          <button
            type="button"
            className="pulse-demo-button"
            onClick={onResolve}
          >
            <ShieldCheck size={18} />
            Resolve &amp; Restore Services
          </button>
        )}

        {completed && (
          <div
            className="pulse-demo-success"
            role="status"
          >
            <CheckCircle2 size={22} />

            <div>
              <strong>Demonstration completed</strong>
              <p>
                Incident resolved and infrastructure
                health recalculated successfully.
              </p>
            </div>
          </div>
        )}
      </div>

      <p className="pulse-demo-disclaimer">
        Interactive simulation · Estimated completion:
        under 2 minutes · No live infrastructure affected
      </p>
    </div>
  )
}
