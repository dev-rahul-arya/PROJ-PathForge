import { useState } from 'react'
import SidePanel from '../components/SidePanel'
import ResourceModal from '../components/ResourceModal'
import ShareModal from '../components/ShareModal'
import {
  nodes as initialNodes,
  edges,
  clusters,
  roadmapTitle,
  NODE_W,
  NODE_H,
} from '../data/roadmapData'
import './Roadmap.css'

// colors per node status
const STATUS_COLORS = {
  done: { bg: '#064E3B', border: '#6EE7B7', color: '#6EE7B7' },
  inprogress: { bg: '#1E1B4B', border: '#818CF8', color: '#C7D2FE' },
  notstarted: { bg: '#242424', border: '#374151', color: '#9CA3AF' },
}

function nodeStyle(node, selected) {
  const c = STATUS_COLORS[node.status]
  const style = {
    left: node.x,
    top: node.y,
    width: NODE_W,
    height: NODE_H,
    background: c.bg,
    borderColor: c.border,
    color: c.color,
  }
  if (selected) {
    style.boxShadow = `0 0 0 2px #0F0F0F, 0 0 0 4px ${c.border}`
    style.transform = 'scale(1.04)'
  }
  return style
}

// build the curved SVG path between two nodes
function connectorPath(from, to) {
  const fx = from.x + NODE_W / 2
  const fy = from.y + NODE_H
  const tx = to.x + NODE_W / 2
  const ty = to.y
  const mid = (fy + ty) / 2
  return `M ${fx} ${fy} C ${fx} ${mid} ${tx} ${mid} ${tx} ${ty}`
}

function Roadmap() {
  const [nodes, setNodes] = useState(initialNodes)
  const [selectedId, setSelectedId] = useState('n5') // start on the in-progress one
  const [modalOpen, setModalOpen] = useState(false)
  const [url, setUrl] = useState('')
  const [shareLink, setShareLink] = useState(null) // set when the Share popup is open

  const selectedNode = nodes.find((n) => n.id === selectedId)
  const doneCount = nodes.filter((n) => n.status === 'done').length

  // helper to look up a node by id (for drawing the edges)
  const nodeById = {}
  nodes.forEach((n) => (nodeById[n.id] = n))

  function changeStatus(nodeId, status) {
    setNodes(nodes.map((n) => (n.id === nodeId ? { ...n, status } : n)))
  }

  function handleSaveResource(preview) {
    // add the pasted link as one of the user's resources and mark the node done
    setNodes(
      nodes.map((n) => {
        if (n.id !== selectedId) return n
        const newRes = {
          favicon: preview ? preview.provider[0] : '?',
          title: preview ? preview.title : url,
          url: url,
        }
        return { ...n, status: 'done', userResources: [...n.userResources, newRes] }
      })
    )
    setUrl('')
    setModalOpen(false)
  }

  function openShare() {
    // random dummy link for now
    const id = Math.random().toString(36).slice(2, 10)
    setShareLink(`https://pathforge.app/r/${id}`)
  }

  return (
    <div className="roadmap-page">
      {/* top bar */}
      <div className="roadmap-topbar">
        <div className="topbar-left">
          <span className="topbar-title">{roadmapTitle}</span>
          <span className="topbar-badge mono">
            {doneCount} / {nodes.length} nodes
          </span>
        </div>
        <div className="topbar-actions">
          <button className="topbar-btn">Fork Roadmap</button>
          <button className="topbar-btn" onClick={openShare}>
            Share
          </button>
        </div>
      </div>

      {/* canvas + side panel */}
      <div className="roadmap-body">
        <div className="canvas-scroll">
          <div className="canvas">
            {/* connector lines */}
            <svg className="canvas-svg" width="720" height="820">
              <defs>
                <filter id="glow" x="-40%" y="-40%" width="180%" height="180%">
                  <feGaussianBlur stdDeviation="3" result="b" />
                  <feMerge>
                    <feMergeNode in="b" />
                    <feMergeNode in="SourceGraphic" />
                  </feMerge>
                </filter>
              </defs>
              {edges.map(([a, b]) => {
                const from = nodeById[a]
                const to = nodeById[b]
                const done = from.status === 'done' && to.status === 'done'
                return (
                  <path
                    key={a + b}
                    d={connectorPath(from, to)}
                    fill="none"
                    stroke={done ? '#6EE7B7' : '#2D2D2D'}
                    strokeWidth={done ? 2 : 1.5}
                    filter={done ? 'url(#glow)' : 'none'}
                  />
                )
              })}
            </svg>

            {/* cluster labels */}
            {clusters.map((cl) => (
              <div
                className="cluster-label mono"
                key={cl.text}
                style={{ left: cl.x, top: cl.y }}
              >
                {cl.text}
              </div>
            ))}

            {/* nodes */}
            {nodes.map((n) => (
              <div
                key={n.id}
                className={
                  n.status === 'inprogress' && n.id !== selectedId
                    ? 'graph-node pulse'
                    : 'graph-node'
                }
                style={nodeStyle(n, n.id === selectedId)}
                onClick={() => setSelectedId(n.id)}
              >
                {n.status === 'done' && <span className="node-check">✓</span>}
                <span>{n.label}</span>
              </div>
            ))}
          </div>
        </div>

        {selectedNode && (
          <SidePanel
            node={selectedNode}
            onClose={() => setSelectedId(null)}
            onStatusChange={(status) => changeStatus(selectedNode.id, status)}
            onAddResource={() => setModalOpen(true)}
          />
        )}
      </div>

      {modalOpen && selectedNode && (
        <ResourceModal
          nodeTitle={selectedNode.label}
          url={url}
          setUrl={setUrl}
          onClose={() => setModalOpen(false)}
          onSave={handleSaveResource}
        />
      )}

      {shareLink && (
        <ShareModal link={shareLink} onClose={() => setShareLink(null)} />
      )}
    </div>
  )
}

export default Roadmap
