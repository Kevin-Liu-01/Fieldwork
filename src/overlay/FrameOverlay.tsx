/**
 * FrameOverlay: Full-screen frame with floating controls
 * Wraps the entire UI with a clean border and control edge
 *
 * Architecture:
 * - Frame edge at viewport boundary (1px clean line)
 * - Floating toolbar with icon controls (top-right, top-left, bottom-right)
 * - Panel docks from edge on demand
 * - Command palette (cmdk) for quick actions
 * - Toast notifications (Sonner)
 * - Inspector panel (Leva-style) for real-time adjustments
 */

import React, { useState, useEffect } from 'react'
import { X, Settings, Eye, Home, Search, Menu, Maximize2, Minimize2 } from 'lucide-react'

interface FrameOverlayProps {
  isEnabled: boolean
  onToggle: (enabled: boolean) => void
  isDocked: boolean
  onDockToggle: (docked: boolean) => void
  children?: React.ReactNode
}

export function FrameOverlay({ isEnabled, onToggle, isDocked, onDockToggle, children }: FrameOverlayProps) {
  const [position, setPosition] = useState<'top-right' | 'top-left' | 'bottom-right'>('top-right')
  const [panelOpen, setPanelOpen] = useState(false)
  const [commandOpen, setCommandOpen] = useState(false)

  // Frame edge style - 1px clean line around viewport
  const frameEdgeCSS = `
    position: fixed;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    pointer-events: none;
    z-index: 2147483643;
    border: 1px solid var(--dide-cream-border);
    border-radius: 0;
  `

  return (
    <>
      {/* Frame edge */}
      {isEnabled && <div style={{ [frameEdgeCSS as any]: true }} className="dide-frame-edge" />}

      {/* Floating toolbar */}
      {isEnabled && (
        <div className={`dide-floating-toolbar dide-toolbar-${position}`}>
          <ToolbarButton
            icon={Eye}
            title="Toggle overlay"
            onClick={() => onToggle(!isEnabled)}
          />
          <ToolbarButton
            icon={Search}
            title="Command palette (⌘K)"
            onClick={() => setCommandOpen(!commandOpen)}
          />
          <ToolbarButton
            icon={Settings}
            title="Settings"
            onClick={() => setPanelOpen(!panelOpen)}
          />
          <ToolbarButton
            icon={Maximize2}
            title={isDocked ? 'Undock' : 'Dock'}
            onClick={() => onDockToggle(!isDocked)}
          />
        </div>
      )}

      {/* Panel (docks from edge) */}
      {panelOpen && (
        <div className={`dide-frame-panel dide-panel-${position}`}>
          <PanelHeader title="Design IDE" onClose={() => setPanelOpen(false)} />
          <PanelContent>{children}</PanelContent>
        </div>
      )}

      {/* Command palette modal */}
      {commandOpen && (
        <CommandPaletteModal onClose={() => setCommandOpen(false)} />
      )}

      <style>{`
        /* Frame edge - subtle border around entire viewport */
        .dide-frame-edge {
          box-shadow: inset 0 0 0 1px var(--dide-cream-border);
          animation: dide-frame-fade-in 200ms var(--dide-ease);
        }

        @keyframes dide-frame-fade-in {
          from {
            opacity: 0;
          }
          to {
            opacity: 1;
          }
        }

        /* Floating toolbar - minimal icon controls */
        .dide-floating-toolbar {
          position: fixed;
          z-index: 2147483644;
          display: flex;
          gap: 4px;
          padding: var(--dide-space-2);
          background: var(--dide-cream-bg);
          border: 1px solid var(--dide-cream-border);
          border-radius: var(--dide-radius);
          box-shadow: var(--dide-shadow);
          opacity: 0.8;
          transition: opacity var(--dide-duration) var(--dide-ease);
        }

        .dide-floating-toolbar:hover {
          opacity: 1;
        }

        /* Toolbar positions */
        .dide-toolbar-top-right {
          top: var(--dide-space-4);
          right: var(--dide-space-4);
        }

        .dide-toolbar-top-left {
          top: var(--dide-space-4);
          left: var(--dide-space-4);
        }

        .dide-toolbar-bottom-right {
          bottom: var(--dide-space-4);
          right: var(--dide-space-4);
        }

        /* Toolbar button */
        .dide-toolbar-button {
          display: flex;
          align-items: center;
          justify-content: center;
          width: 32px;
          height: 32px;
          background: transparent;
          border: none;
          border-radius: var(--dide-radius-sm);
          color: var(--dide-cream-text-secondary);
          cursor: pointer;
          transition: all var(--dide-duration) var(--dide-ease);
          padding: 0;
          margin: 0;
        }

        .dide-toolbar-button:hover {
          background: var(--dide-cream-surface);
          color: var(--dide-cream-text);
          transform: scale(1.05);
        }

        .dide-toolbar-button:active {
          transform: scale(0.95);
        }

        /* Frame panel - slides in from edge */
        .dide-frame-panel {
          position: fixed;
          z-index: 2147483644;
          background: var(--dide-cream-bg);
          border: 1px solid var(--dide-cream-border);
          box-shadow: var(--dide-shadow-lg);
          overflow: hidden;
          display: flex;
          flex-direction: column;
          animation: dide-panel-slide-in 240ms var(--dide-ease);
          max-height: 80vh;
        }

        .dide-panel-top-right {
          top: 60px;
          right: var(--dide-space-4);
          width: 400px;
          border-radius: var(--dide-radius);
          max-width: calc(100vw - 32px);
        }

        .dide-panel-top-left {
          top: 60px;
          left: var(--dide-space-4);
          width: 400px;
          border-radius: var(--dide-radius);
          max-width: calc(100vw - 32px);
        }

        .dide-panel-bottom-right {
          bottom: 60px;
          right: var(--dide-space-4);
          width: 400px;
          border-radius: var(--dide-radius);
          max-width: calc(100vw - 32px);
        }

        @keyframes dide-panel-slide-in {
          from {
            opacity: 0;
            transform: translateY(-8px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        /* Panel header */
        .dide-panel-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: var(--dide-space-3) var(--dide-space-4);
          border-bottom: 1px solid var(--dide-cream-border);
          flex-shrink: 0;
        }

        .dide-panel-header-title {
          font-size: 13px;
          font-weight: 600;
          color: var(--dide-cream-text);
          margin: 0;
          padding: 0;
        }

        .dide-panel-header-close {
          display: flex;
          align-items: center;
          justify-content: center;
          width: 24px;
          height: 24px;
          background: transparent;
          border: none;
          color: var(--dide-cream-text-secondary);
          cursor: pointer;
          transition: all var(--dide-duration) var(--dide-ease);
          padding: 0;
          margin: 0;
        }

        .dide-panel-header-close:hover {
          color: var(--dide-cream-text);
          background: var(--dide-cream-surface);
          border-radius: var(--dide-radius-sm);
        }

        /* Panel content - scrollable */
        .dide-panel-content {
          flex: 1;
          overflow-y: auto;
          overflow-x: hidden;
          padding: var(--dide-space-4);
        }

        /* Command palette - centered modal */
        .dide-command-backdrop {
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: rgba(0, 0, 0, 0.5);
          z-index: 2147483645;
          display: flex;
          align-items: flex-start;
          justify-content: center;
          padding-top: 20vh;
          animation: dide-backdrop-fade-in 150ms ease-out;
        }

        @keyframes dide-backdrop-fade-in {
          from {
            opacity: 0;
          }
          to {
            opacity: 1;
          }
        }

        .dide-command-modal {
          width: 100%;
          max-width: 500px;
          background: var(--dide-cream-bg);
          border: 1px solid var(--dide-cream-border);
          border-radius: var(--dide-radius);
          box-shadow: var(--dide-shadow-lg);
          overflow: hidden;
          animation: dide-command-slide-in 200ms var(--dide-ease);
        }

        @keyframes dide-command-slide-in {
          from {
            opacity: 0;
            transform: scale(0.95);
          }
          to {
            opacity: 1;
            transform: scale(1);
          }
        }

        /* Command input */
        .dide-command-input {
          width: 100%;
          padding: var(--dide-space-3) var(--dide-space-4);
          border: none;
          border-bottom: 1px solid var(--dide-cream-border);
          background: var(--dide-cream-surface);
          color: var(--dide-cream-text);
          font-size: 13px;
          font-family: var(--dide-font);
        }

        .dide-command-input::placeholder {
          color: var(--dide-cream-text-tertiary);
        }

        .dide-command-input:focus {
          outline: none;
          background: var(--dide-cream-surface-hover);
        }

        /* Command list */
        .dide-command-list {
          max-height: 300px;
          overflow-y: auto;
          padding: var(--dide-space-2);
        }

        .dide-command-item {
          padding: var(--dide-space-2) var(--dide-space-3);
          border-radius: var(--dide-radius-sm);
          cursor: pointer;
          transition: all var(--dide-duration-fast) var(--dide-ease);
          font-size: 12px;
          color: var(--dide-cream-text-secondary);
        }

        .dide-command-item:hover {
          background: var(--dide-cream-surface);
          color: var(--dide-cream-text);
        }

        .dide-command-item.active {
          background: var(--dide-cream-accent-muted);
          color: var(--dide-cream-accent);
          font-weight: 500;
        }
      `}</style>
    </>
  )
}

interface ToolbarButtonProps {
  icon: any
  title: string
  onClick: () => void
}

function ToolbarButton({ icon: Icon, title, onClick }: ToolbarButtonProps) {
  return (
    <button
      className="dide-toolbar-button"
      title={title}
      onClick={onClick}
      type="button"
    >
      <Icon size={16} />
    </button>
  )
}

interface PanelHeaderProps {
  title: string
  onClose: () => void
}

function PanelHeader({ title, onClose }: PanelHeaderProps) {
  return (
    <div className="dide-panel-header">
      <h2 className="dide-panel-header-title">{title}</h2>
      <button
        className="dide-panel-header-close"
        onClick={onClose}
        type="button"
        title="Close"
      >
        <X size={16} />
      </button>
    </div>
  )
}

interface PanelContentProps {
  children?: React.ReactNode
}

function PanelContent({ children }: PanelContentProps) {
  return <div className="dide-panel-content">{children}</div>
}

interface CommandPaletteModalProps {
  onClose: () => void
}

function CommandPaletteModal({ onClose }: CommandPaletteModalProps) {
  const [query, setQuery] = React.useState('')
  const [selectedIndex, setSelectedIndex] = React.useState(0)

  const commands = [
    { id: 'pick', label: 'Pick element (⌘P)', icon: '🎯' },
    { id: 'audit', label: 'Audit element (⌘A)', icon: '✓' },
    { id: 'draw', label: 'Draw on canvas (⌘D)', icon: '🖌️' },
    { id: 'version', label: 'Capture version (⌘V)', icon: '📸' },
    { id: 'chat', label: 'Chat with Claude (⌘/)', icon: '💬' },
    { id: 'export', label: 'Export violations', icon: '📥' },
  ]

  const filtered = commands.filter(cmd =>
    cmd.label.toLowerCase().includes(query.toLowerCase())
  )

  return (
    <div className="dide-command-backdrop" onClick={onClose}>
      <div
        className="dide-command-modal"
        onClick={(e) => e.stopPropagation()}
      >
        <input
          className="dide-command-input"
          type="text"
          placeholder="Search commands... (⌘K)"
          value={query}
          onChange={(e) => {
            setQuery(e.target.value)
            setSelectedIndex(0)
          }}
          onKeyDown={(e) => {
            if (e.key === 'Escape') onClose()
            if (e.key === 'ArrowDown') setSelectedIndex(Math.min(selectedIndex + 1, filtered.length - 1))
            if (e.key === 'ArrowUp') setSelectedIndex(Math.max(selectedIndex - 1, 0))
            if (e.key === 'Enter') {
              // Execute command
              onClose()
            }
          }}
          autoFocus
        />
        <div className="dide-command-list">
          {filtered.length === 0 ? (
            <div style={{ padding: 'var(--dide-space-4)', color: 'var(--dide-cream-text-tertiary)', textAlign: 'center' }}>
              No commands found
            </div>
          ) : (
            filtered.map((cmd, idx) => (
              <div
                key={cmd.id}
                className={`dide-command-item ${idx === selectedIndex ? 'active' : ''}`}
                onClick={() => onClose()}
              >
                <span>{cmd.icon}</span> {cmd.label}
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  )
}
