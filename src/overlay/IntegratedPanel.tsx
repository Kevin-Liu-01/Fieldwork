/**
 * IntegratedPanel: Main component that combines Frame, Toolbar, Canvas, and Evaluator
 *
 * Manages state for:
 * - Active tools and tabs
 * - Toolbar visibility and writing box
 * - Drawing canvas
 * - Element selection and auditing
 * - Artifact management
 */

import React, { useState, useCallback } from 'react'
import { FrameOverlay } from './FrameOverlay.js'
import { ToolbarPanel, Artifact } from './ToolbarPanel.js'
import { DrawingCanvas } from './DrawingCanvas.js'
import { DesignSystemEvaluatorLite } from '../designSystemEvaluator-lite.js'
import { OverlayClient } from './client.js'
import type { DesignSystemConfig } from '../types.js'

interface IntegratedPanelProps {
  client: OverlayClient
  port: number
  designSystem?: DesignSystemConfig
}

export function IntegratedPanel({ client, port, designSystem }: IntegratedPanelProps) {
  const [isEnabled, setIsEnabled] = useState(true)
  const [isDocked, setIsDocked] = useState(false)
  const [activeTools, setActiveTools] = useState<Set<string>>(new Set())
  const [writingBoxContent, setWritingBoxContent] = useState('')
  const [artifacts, setArtifacts] = useState<Artifact[]>([])
  const [drawingActive, setDrawingActive] = useState(false)
  const [selectedElement, setSelectedElement] = useState<HTMLElement | null>(null)
  const [auditResult, setAuditResult] = useState<any>(null)

  // Initialize evaluator (Sigil optional, works standalone)
  const evaluator = React.useMemo(() => new DesignSystemEvaluatorLite(), [])

  // Handle tool clicks
  const handleToolClick = useCallback((tool: string) => {
    const newTools = new Set(activeTools)

    if (tool === 'draw') {
      setDrawingActive(!drawingActive)
      if (!drawingActive) {
        newTools.add(tool)
      } else {
        newTools.delete(tool)
      }
    } else if (tool === 'pick') {
      // Element picker mode
      const body = document.body
      const originalCursor = body.style.cursor
      body.style.cursor = 'crosshair'

      const handlePickClick = (e: MouseEvent) => {
        e.preventDefault()
        e.stopPropagation()

        const element = e.target as HTMLElement
        if (element && element !== body) {
          setSelectedElement(element)

          // Run audit immediately
          const selector = element.className
            ? `.${element.className.split(' ')[0]}`
            : element.tagName.toLowerCase()
          const audit = evaluator.auditElement(element, selector)
          setAuditResult(audit)

          // Create artifact
          const artifact: Artifact = {
            id: `audit-${Date.now()}`,
            name: `Audit: ${selector}`,
            type: 'audit',
            data: audit,
            timestamp: Date.now(),
          }
          setArtifacts([...artifacts, artifact])
        }

        body.style.cursor = originalCursor
        document.removeEventListener('click', handlePickClick, true)
        newTools.delete('pick')
        setActiveTools(newTools)
      }

      document.addEventListener('click', handlePickClick, true)
      newTools.add(tool)
    } else if (tool === 'audit' && selectedElement) {
      const selector = selectedElement.className
        ? `.${selectedElement.className.split(' ')[0]}`
        : selectedElement.tagName.toLowerCase()
      const audit = evaluator.auditElement(selectedElement, selector)
      setAuditResult(audit)

      const artifact: Artifact = {
        id: `audit-${Date.now()}`,
        name: `Audit: ${selector}`,
        type: 'audit',
        data: audit,
        timestamp: Date.now(),
      }
      setArtifacts([...artifacts, artifact])
    } else if (tool === 'chat') {
      if (writingBoxContent.trim()) {
        // Send to Claude Code
        client.send({
          type: 'agent-message',
          content: writingBoxContent,
        })
        setWritingBoxContent('')

        const artifact: Artifact = {
          id: `chat-${Date.now()}`,
          name: 'Chat: ' + writingBoxContent.substring(0, 30),
          type: 'chat',
          data: { message: writingBoxContent },
          timestamp: Date.now(),
        }
        setArtifacts([...artifacts, artifact])
      }
    }

    setActiveTools(newTools)
  }, [activeTools, drawingActive, selectedElement, evaluator, artifacts, client, writingBoxContent])

  const handleRemoveArtifact = useCallback((id: string) => {
    setArtifacts(artifacts.filter(a => a.id !== id))
  }, [artifacts])

  const handleDrawingClose = () => {
    setDrawingActive(false)
    const newTools = new Set(activeTools)
    newTools.delete('draw')
    setActiveTools(newTools)
  }

  const handleSaveDrawing = (image: string, bounds: DOMRect) => {
    const artifact: Artifact = {
      id: `drawing-${Date.now()}`,
      name: 'Drawing ' + new Date().toLocaleTimeString(),
      type: 'drawing',
      data: { image, bounds },
      timestamp: Date.now(),
    }
    setArtifacts([...artifacts, artifact])
  }

  return (
    <>
      {/* Frame overlay with border and toolbar */}
      <FrameOverlay
        isEnabled={isEnabled}
        onToggle={setIsEnabled}
        isDocked={isDocked}
        onDockToggle={setIsDocked}
      >
        {auditResult && (
          <div className="dide-audit-display">
            <h3>Audit Results</h3>
            <div className="audit-score">Score: {auditResult.score}/100</div>
            {auditResult.issues && auditResult.issues.length > 0 && (
              <div className="audit-issues">
                <h4>Issues ({auditResult.issues.length})</h4>
                {auditResult.issues.map((issue: any, idx: number) => (
                  <div key={idx} className="issue-item" data-severity={issue.severity}>
                    <span className="issue-type">{issue.type}</span>
                    <span className="issue-message">{issue.message}</span>
                    <span className="issue-suggestion">{issue.suggestion}</span>
                  </div>
                ))}
              </div>
            )}
            {auditResult.suggestions && auditResult.suggestions.length > 0 && (
              <div className="audit-suggestions">
                <h4>Suggestions</h4>
                {auditResult.suggestions.map((s: any, idx: number) => (
                  <div key={idx} className="suggestion-item">
                    <strong>{s.title}</strong>
                    <p>{s.description}</p>
                    {s.url && (
                      <a href={s.url} target="_blank" rel="noopener noreferrer">
                        Learn more →
                      </a>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </FrameOverlay>

      {/* Toolbar panel at bottom center */}
      {isEnabled && (
        <ToolbarPanel
          onToolClick={handleToolClick}
          activeTools={activeTools}
          artifacts={artifacts}
          onRemoveArtifact={handleRemoveArtifact}
          writingBoxContent={writingBoxContent}
          onWritingBoxChange={setWritingBoxContent}
        />
      )}

      {/* Drawing canvas */}
      {drawingActive && (
        <DrawingCanvas
          isActive={drawingActive}
          onClose={handleDrawingClose}
          onSaveDrawing={handleSaveDrawing}
        />
      )}

      <style>{`
        /* Audit display in frame */
        .dide-audit-display {
          padding: var(--dide-space-4);
          font-size: 12px;
        }

        .dide-audit-display h3 {
          margin: 0 0 var(--dide-space-3) 0;
          font-size: 14px;
          color: var(--dide-cream-text);
        }

        .audit-score {
          padding: var(--dide-space-3);
          background: var(--dide-cream-surface);
          border-radius: var(--dide-radius-sm);
          margin-bottom: var(--dide-space-3);
          font-size: 13px;
          font-weight: 600;
          color: var(--dide-cream-accent);
        }

        .audit-issues {
          margin-bottom: var(--dide-space-4);
        }

        .audit-issues h4,
        .audit-suggestions h4 {
          margin: 0 0 var(--dide-space-2) 0;
          font-size: 11px;
          font-weight: 600;
          text-transform: uppercase;
          letter-spacing: 0.05em;
          color: var(--dide-cream-text-secondary);
        }

        .issue-item {
          padding: var(--dide-space-2);
          margin-bottom: var(--dide-space-2);
          border-left: 2px solid var(--dide-cream-border);
          border-radius: var(--dide-radius-sm);
          background: var(--dide-cream-surface);
          display: flex;
          flex-direction: column;
          gap: 4px;
        }

        .issue-item[data-severity="error"] {
          border-left-color: var(--dide-cream-error);
          background: rgba(200, 90, 84, 0.05);
        }

        .issue-item[data-severity="warning"] {
          border-left-color: var(--dide-cream-warn);
          background: rgba(200, 154, 96, 0.05);
        }

        .issue-item[data-severity="info"] {
          border-left-color: var(--dide-cream-info);
          background: rgba(90, 127, 184, 0.05);
        }

        .issue-type {
          font-weight: 600;
          color: var(--dide-cream-text);
          font-size: 11px;
          text-transform: uppercase;
        }

        .issue-message {
          color: var(--dide-cream-text-secondary);
          font-family: var(--dide-mono);
        }

        .issue-suggestion {
          color: var(--dide-cream-text-tertiary);
          font-style: italic;
          font-size: 11px;
        }

        .audit-suggestions {
          margin-top: var(--dide-space-4);
        }

        .suggestion-item {
          padding: var(--dide-space-2);
          margin-bottom: var(--dide-space-2);
          background: var(--dide-cream-surface);
          border-radius: var(--dide-radius-sm);
        }

        .suggestion-item strong {
          display: block;
          color: var(--dide-cream-text);
          margin-bottom: 4px;
          font-size: 11px;
        }

        .suggestion-item p {
          margin: 0 0 4px 0;
          color: var(--dide-cream-text-secondary);
          line-height: 1.4;
        }

        .suggestion-item a {
          font-size: 10px;
          color: var(--dide-cream-accent);
          text-decoration: none;
        }

        .suggestion-item a:hover {
          text-decoration: underline;
        }
      `}</style>
    </>
  )
}
