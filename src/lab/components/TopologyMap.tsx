
import { useCallback, useEffect, useMemo } from 'react'

import {
  ReactFlow,
  Background,
  BackgroundVariant,
  Controls,
  MiniMap,
  Handle,
  Position,
  MarkerType,
  useNodesState,
} from '@xyflow/react'

import type {
  Node,
  Edge,
  NodeProps,
} from '@xyflow/react'

import {
  Building2,
  Monitor,
  Database,
  Server,
  Network,
  Cloud,
  Router,
} from 'lucide-react'

import type {
  ConfigurationItem,
  CIRelationship,
  CIType,
  OperationalStatus,
} from '../types'

import '@xyflow/react/dist/style.css'
import '../../styles/EngineeringLab.css'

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

const statusColors: Record<OperationalStatus, string> = {
  operational: '#4ade80',
  degraded: '#fbbf24',
  offline: '#fb7185',
  maintenance: '#60a5fa',
}

type CINode = Node<
  { ci: ConfigurationItem },
  'configurationItem'
>

interface TopologyMapProps {
  configurationItems: ConfigurationItem[]
  relationships: CIRelationship[]
  selectedCIId: string | null
  onSelectCI: (ciId: string) => void
}

function ConfigurationItemNode({
  data,
  selected,
}: NodeProps<CINode>) {
  const { ci } = data
  const Icon = ciIcons[ci.type]

  return (
    <div
      className={[
        'pulse-ci-node',
        `pulse-ci-node--${ci.status}`,
        selected ? 'pulse-ci-node--selected' : '',
      ].join(' ')}
    >
      <Handle
        type="target"
        position={Position.Top}
      />

      <div className="pulse-ci-node-header">
        <div className="pulse-ci-icon">
          <Icon size={19} />
        </div>

        <span
          className="pulse-ci-status-dot"
          style={{
            backgroundColor: statusColors[ci.status],
          }}
        />
      </div>

      <span className="pulse-ci-type">
        {ciTypeLabels[ci.type]}
      </span>

      <strong className="pulse-ci-name">
        {ci.name}
      </strong>

      <div className="pulse-ci-node-footer">
        <span>{ci.id.toUpperCase()}</span>

        <span
          style={{
            color: statusColors[ci.status],
          }}
        >
          {ci.status.toUpperCase()}
        </span>
      </div>

      <Handle
        type="source"
        position={Position.Bottom}
      />
    </div>
  )
}

const nodeTypes = {
  configurationItem: ConfigurationItemNode,
}

function createNodes(
  configurationItems: ConfigurationItem[],
  selectedCIId: string | null,
): CINode[] {
  return configurationItems.map((ci) => ({
    id: ci.id,
    type: 'configurationItem',
    position: ci.position,
    data: { ci },
    selected: ci.id === selectedCIId,
    draggable: true,
    connectable: false,
    deletable: false,
    ariaLabel: `${ci.name}, ${ci.status}`,
  }))
}

export default function TopologyMap({
  configurationItems,
  relationships,
  selectedCIId,
  onSelectCI,
}: TopologyMapProps) {
  const [nodes, setNodes, onNodesChange] =
    useNodesState<CINode>(
      createNodes(
        configurationItems,
        selectedCIId,
      ),
    )

  useEffect(() => {
    setNodes((previousNodes) => {
      const previousMap = new Map(
        previousNodes.map((node) => [
          node.id,
          node,
        ]),
      )

      return createNodes(
        configurationItems,
        selectedCIId,
      ).map((node) => ({
        ...node,
        position:
          previousMap.get(node.id)?.position ??
          node.position,
      }))
    })
  }, [
    configurationItems,
    selectedCIId,
    setNodes,
  ])

  const edges = useMemo<Edge[]>(() => {
    const ciMap = new Map(
      configurationItems.map((ci) => [
        ci.id,
        ci,
      ]),
    )

    return relationships
      .filter(
        (relationship) =>
          ciMap.has(relationship.source) &&
          ciMap.has(relationship.target),
      )
      .map((relationship) => {
        const source = ciMap.get(
          relationship.source,
        )

        const target = ciMap.get(
          relationship.target,
        )

        const impacted =
          source?.status !== 'operational' &&
          target?.status !== 'operational'

        const color = impacted
          ? '#fb7185'
          : '#65558f'

        return {
          id: relationship.id,
          source: relationship.source,
          target: relationship.target,
          type: 'smoothstep',
          animated: impacted,
          selectable: false,
          deletable: false,
          style: {
            stroke: color,
            strokeWidth: impacted ? 2.5 : 1.5,
            strokeDasharray: impacted
              ? undefined
              : '5 4',
          },
          markerEnd: {
            type: MarkerType.ArrowClosed,
            color,
          },
        }
      })
  }, [configurationItems, relationships])

  const handleNodeClick = useCallback(
    (_event: React.MouseEvent, node: CINode) => {
      onSelectCI(node.id)
    },
    [onSelectCI],
  )

  return (
    <div className="pulse-topology">
      <div className="pulse-topology-header">
        <div>
          <span className="pulse-panel-eyebrow">
            CMDB / SERVICE MAPPING
          </span>

          <h3>Infrastructure Topology</h3>

          <p>
            Explore configuration items and
            enterprise service dependencies.
          </p>
        </div>

        <div className="pulse-topology-count">
          <Network size={16} />
          {configurationItems.length} CIs
        </div>
      </div>

      <div className="pulse-topology-canvas">
        <ReactFlow<CINode, Edge>
          nodes={nodes}
          edges={edges}
          nodeTypes={nodeTypes}
          onNodesChange={onNodesChange}
          onNodeClick={handleNodeClick}
          nodesConnectable={false}
          deleteKeyCode={null}
          className="dark"
          minZoom={0.15}
          maxZoom={2}
          fitView
          fitViewOptions={{ padding: 0.12, maxZoom: 0.85, }}
        >
          <Background
            variant={BackgroundVariant.Dots}
            gap={22}
            size={1}
            color="#283147"
          />

          <Controls
            position="bottom-left"
            showInteractive={false}
          />

         <MiniMap
            position="bottom-right"
            style={{
                width: 120,
                height: 90,
            }}
            pannable
            zoomable
            nodeColor={(node) => {
             const ci = configurationItems.find(
            (item) => item.id === node.id,
            )

            return ci
            ? statusColors[ci.status]
             : '#64748b'
            }}
             maskColor="rgba(7, 9, 15, 0.75)"
            />
        </ReactFlow>
      </div>

      <div className="pulse-topology-legend">
        {Object.entries(statusColors).map(
          ([status, color]) => (
            <span key={status}>
              <i
                style={{
                  backgroundColor: color,
                }}
              />
              {status}
            </span>
          ),
        )}

        <span className="pulse-topology-hint">
          Drag nodes · Scroll to zoom · Click to inspect
        </span>
      </div>
    </div>
  )
}
