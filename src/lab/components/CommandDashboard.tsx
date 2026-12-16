
import {
  Activity,
  Network,
  ShieldAlert,
  Ticket,
  Gauge,
  CheckCircle2,
} from 'lucide-react'

import type { DashboardMetrics } from '../types'

interface CommandDashboardProps {
  metrics: DashboardMetrics
}

export default function CommandDashboard({
  metrics,
}: CommandDashboardProps) {
  const cards = [
    {
      label: 'Infrastructure Health',
      value: `${metrics.serviceHealth}%`,
      detail: 'Weighted infrastructure availability',
      icon: Activity,
      color:
        metrics.serviceHealth === 100
          ? '#4ade80'
          : metrics.serviceHealth >= 70
            ? '#fbbf24'
            : '#fb7185',
    },
    {
      label: 'Configuration Items',
      value: metrics.totalCIs,
      detail: `${metrics.operationalCIs} operational`,
      icon: Network,
      color: '#22d3ee',
    },
    {
      label: 'Active Incidents',
      value: metrics.activeIncidents,
      detail: `${metrics.criticalIncidents} critical priority`,
      icon: Ticket,
      color: '#c4b5fd',
    },
    {
      label: 'Offline Infrastructure',
      value: metrics.offlineCIs,
      detail: `${metrics.degradedCIs} degraded CIs`,
      icon: ShieldAlert,
      color:
        metrics.offlineCIs > 0
          ? '#fb7185'
          : '#4ade80',
    },
    {
      label: 'Average Operational Risk',
      value: `${metrics.averageRiskScore}/100`,
      detail: 'Across active incidents',
      icon: Gauge,
      color:
        metrics.averageRiskScore >= 80
          ? '#fb7185'
          : metrics.averageRiskScore >= 35
            ? '#fbbf24'
            : '#4ade80',
    },
    {
      label: 'Resolved Incidents',
      value: metrics.resolvedIncidents,
      detail: 'Resolved or closed records',
      icon: CheckCircle2,
      color: '#4ade80',
    },
  ]

  return (
    <div
      className="pulse-dashboard"
      aria-label="Infrastructure dashboard metrics"
    >
      {cards.map((card) => {
        const Icon = card.icon

        return (
          <article
            key={card.label}
            className="pulse-dashboard-card"
          >
            <div className="pulse-dashboard-card-top">
              <span>{card.label}</span>

              <Icon
                size={20}
                style={{ color: card.color }}
              />
            </div>

            <strong style={{ color: card.color }}>
              {card.value}
            </strong>

            <p>{card.detail}</p>
          </article>
        )
      })}
    </div>
  )
}
