
export type CIType =
  | 'business_service'
  | 'application'
  | 'database'
  | 'server'
  | 'network'
  | 'api_gateway'
  | 'cloud_service'

export type OperationalStatus =
  | 'operational'
  | 'degraded'
  | 'offline'
  | 'maintenance'

export type Criticality =
  | 'critical'
  | 'high'
  | 'medium'
  | 'low'

export type RelationshipType =
  | 'depends_on'
  | 'runs_on'
  | 'connects_to'
  | 'hosted_on'

export type IncidentState =
  | 'new'
  | 'in_progress'
  | 'on_hold'
  | 'resolved'
  | 'closed'

export type Impact = 1 | 2 | 3
export type Urgency = 1 | 2 | 3
export type Priority = 1 | 2 | 3 | 4 | 5

export interface ConfigurationItem {
  id: string
  name: string
  type: CIType
  description: string
  status: OperationalStatus
  criticality: Criticality
  environment: 'production' | 'development' | 'testing'
  owner: string
  assignmentGroup: string
  ipAddress?: string
  location?: string
  position: {
    x: number
    y: number
  }
}

export interface CIRelationship {
  id: string
  source: string
  target: string
  type: RelationshipType
}

export interface Incident {
  id: string
  number: string
  shortDescription: string
  description: string
  configurationItemId: string
  affectedCIIds: string[]
  impact: Impact
  urgency: Urgency
  priority: Priority
  state: IncidentState
  riskScore: number
  assignmentGroup: string
  createdAt: string
  updatedAt: string
  resolvedAt?: string
  resolutionNotes?: string
}

export interface ImpactAnalysis {
  rootCauseId: string
  affectedCIIds: string[]
  affectedServiceIds: string[]
  totalAffected: number
  criticalAffected: number
}

export interface RiskAssessment {
  score: number
  level: Criticality
  factors: string[]
  explanation: string
}

export interface SystemEvent {
  id: string
  timestamp: string
  level: 'info' | 'success' | 'warning' | 'error'
  source:
    | 'SYSTEM'
    | 'CMDB'
    | 'INCIDENT'
    | 'BUSINESS_RULE'
    | 'WORKFLOW'
    | 'RISK_ENGINE'
    | 'API'
  message: string
}

export interface DashboardMetrics {
  totalCIs: number
  operationalCIs: number
  degradedCIs: number
  offlineCIs: number
  activeIncidents: number
  criticalIncidents: number
  resolvedIncidents: number
  serviceHealth: number
  averageRiskScore: number
}
