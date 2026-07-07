/**
 * DrawingCanvas: Annotation and drawing with element selection
 *
 * Features:
 * - Freehand drawing with color picker
 * - Element selection/highlighting (rectangular box)
 * - Undo/clear
 * - Export as image
 * - Overlay on top of entire UI
 */

import React, { useRef, useEffect, useState } from 'react'
import { RotateCcw, Trash2, Download, Eye, EyeOff } from 'lucide-react'

interface DrawingCanvasProps {
  isActive: boolean
  onClose: () => void
  onSaveDrawing?: (image: string, bounds: DOMRect) => void
}

interface DrawPoint {
  x: number
  y: number
  color: string
  size: number
}

interface SelectionBox {
  startX: number
  startY: number
  endX: number
  endY: number
  color: string
}

export function DrawingCanvas({ isActive, onClose, onSaveDrawing }: DrawingCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const [isDrawing, setIsDrawing] = useState(false)
  const [isSelecting, setIsSelecting] = useState(false)
  const [mode, setMode] = useState<'draw' | 'select'>('draw')
  const [color, setColor] = useState('#7b5a4e')
  const [size, setSize] = useState(2)
  const [history, setHistory] = useState<ImageData[]>([])
  const [selectedElement, setSelectedElement] = useState<HTMLElement | null>(null)
  const [visible, setVisible] = useState(true)

  const drawPoints = useRef<DrawPoint[]>([])
  const selectionBoxes = useRef<SelectionBox[]>([])

  useEffect(() => {
    if (!isActive || !canvasRef.current) return

    const canvas = canvasRef.current
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    // Set canvas size to viewport
    canvas.width = window.innerWidth
    canvas.height = window.innerHeight

    // Draw clear background (transparent)
    ctx.clearRect(0, 0, canvas.width, canvas.height)

    // Redraw existing content
    drawPoints.current.forEach((point, idx) => {
      if (idx === 0) {
        ctx.beginPath()
        ctx.moveTo(point.x, point.y)
        ctx.strokeStyle = point.color
        ctx.lineWidth = point.size
        ctx.lineCap = 'round'
        ctx.lineJoin = 'round'
      } else if (drawPoints.current[idx - 1].color === point.color &&
                 drawPoints.current[idx - 1].size === point.size) {
        ctx.lineTo(point.x, point.y)
      } else {
        ctx.stroke()
        ctx.beginPath()
        ctx.moveTo(point.x, point.y)
        ctx.strokeStyle = point.color
        ctx.lineWidth = point.size
        ctx.lineCap = 'round'
        ctx.lineJoin = 'round'
      }
    })
    if (drawPoints.current.length > 0) {
      ctx.stroke()
    }

    // Draw selection boxes
    selectionBoxes.current.forEach((box) => {
      const width = Math.abs(box.endX - box.startX)
      const height = Math.abs(box.endY - box.startY)
      const minX = Math.min(box.startX, box.endX)
      const minY = Math.min(box.startY, box.endY)

      ctx.strokeStyle = box.color
      ctx.lineWidth = 2
      ctx.setLineDash([5, 5])
      ctx.strokeRect(minX, minY, width, height)
      ctx.setLineDash([])
    })
  }, [isActive, drawPoints, selectionBoxes])

  const handleMouseDown = (e: React.MouseEvent<HTMLCanvasElement>) => {
    if (!canvasRef.current) return

    const rect = canvasRef.current.getBoundingClientRect()
    const x = e.clientX - rect.left
    const y = e.clientY - rect.top

    if (mode === 'draw') {
      setIsDrawing(true)
      // Save state for undo
      const ctx = canvasRef.current.getContext('2d')
      if (ctx) {
        setHistory([...history, ctx.getImageData(0, 0, canvasRef.current.width, canvasRef.current.height)])
      }
    } else if (mode === 'select') {
      setIsSelecting(true)
      selectionBoxes.current = [
        ...selectionBoxes.current,
        { startX: x, startY: y, endX: x, endY: y, color }
      ]
    }
  }

  const handleMouseMove = (e: React.MouseEvent<HTMLCanvasElement>) => {
    if (!canvasRef.current) return

    const rect = canvasRef.current.getBoundingClientRect()
    const x = e.clientX - rect.left
    const y = e.clientY - rect.top

    if (isDrawing && mode === 'draw') {
      drawPoints.current.push({ x, y, color, size })
    } else if (isSelecting && mode === 'select' && selectionBoxes.current.length > 0) {
      const lastBox = selectionBoxes.current[selectionBoxes.current.length - 1]
      lastBox.endX = x
      lastBox.endY = y
    }

    // Check if hovering over element
    const element = document.elementFromPoint(e.clientX, e.clientY) as HTMLElement
    if (element && element !== canvasRef.current) {
      setSelectedElement(element)
    }
  }

  const handleMouseUp = () => {
    setIsDrawing(false)
    setIsSelecting(false)
  }

  const handleUndo = () => {
    if (history.length > 0) {
      const newHistory = [...history]
      const previousImage = newHistory.pop()
      setHistory(newHistory)

      if (canvasRef.current && previousImage) {
        const ctx = canvasRef.current.getContext('2d')
        if (ctx) {
          ctx.putImageData(previousImage, 0, 0)
          drawPoints.current = []
        }
      }
    }
  }

  const handleClear = () => {
    if (!canvasRef.current) return

    const ctx = canvasRef.current.getContext('2d')
    if (ctx) {
      setHistory([...history, ctx.getImageData(0, 0, canvasRef.current.width, canvasRef.current.height)])
      ctx.clearRect(0, 0, canvasRef.current.width, canvasRef.current.height)
      drawPoints.current = []
      selectionBoxes.current = []
    }
  }

  const handleExport = async () => {
    if (!canvasRef.current) return

    const image = canvasRef.current.toDataURL('image/png')
    const bounds = canvasRef.current.getBoundingClientRect()

    if (onSaveDrawing) {
      onSaveDrawing(image, bounds)
    }

    // Also offer direct download
    const link = document.createElement('a')
    link.href = image
    link.download = `design-ide-drawing-${Date.now()}.png`
    link.click()
  }

  if (!isActive) return null

  return (
    <div className="dide-drawing-canvas-container">
      {/* Canvas for drawing */}
      <canvas
        ref={canvasRef}
        className={`dide-drawing-canvas ${!visible ? 'hidden' : ''}`}
        onMouseDown={handleMouseDown}
        onMouseMove={handleMouseMove}
        onMouseUp={handleMouseUp}
        onMouseLeave={handleMouseUp}
      />

      {/* Drawing toolbar */}
      <div className="dide-drawing-toolbar">
        <div className="toolbar-group">
          <label className="tool-label">Mode:</label>
          <div className="mode-buttons">
            <button
              className={`mode-button ${mode === 'draw' ? 'active' : ''}`}
              onClick={() => setMode('draw')}
              title="Draw mode"
              type="button"
            >
              🖌️ Draw
            </button>
            <button
              className={`mode-button ${mode === 'select' ? 'active' : ''}`}
              onClick={() => setMode('select')}
              title="Select element"
              type="button"
            >
              📦 Select
            </button>
          </div>
        </div>

        <div className="toolbar-group">
          <label className="tool-label">Color:</label>
          <div className="color-inputs">
            <input
              type="color"
              value={color}
              onChange={(e) => setColor(e.target.value)}
              className="color-picker"
            />
            <span className="color-value">{color}</span>
          </div>
        </div>

        <div className="toolbar-group">
          <label className="tool-label">Size:</label>
          <input
            type="range"
            min="1"
            max="10"
            value={size}
            onChange={(e) => setSize(parseInt(e.target.value))}
            className="size-slider"
          />
          <span className="size-value">{size}px</span>
        </div>

        <div className="toolbar-group">
          <button
            className="toolbar-icon-button"
            onClick={() => setVisible(!visible)}
            title={visible ? 'Hide canvas' : 'Show canvas'}
            type="button"
          >
            {visible ? <EyeOff size={16} /> : <Eye size={16} />}
          </button>
          <button
            className="toolbar-icon-button"
            onClick={handleUndo}
            title="Undo"
            type="button"
          >
            <RotateCcw size={16} />
          </button>
          <button
            className="toolbar-icon-button warning"
            onClick={handleClear}
            title="Clear all"
            type="button"
          >
            <Trash2 size={16} />
          </button>
          <button
            className="toolbar-icon-button success"
            onClick={handleExport}
            title="Export as image"
            type="button"
          >
            <Download size={16} />
          </button>
        </div>

        {selectedElement && (
          <div className="selected-element-info">
            <span className="element-tag">&lt;{selectedElement.tagName.toLowerCase()}&gt;</span>
            <span className="element-class">{selectedElement.className}</span>
          </div>
        )}

        <button className="toolbar-close" onClick={onClose} type="button">✕</button>
      </div>

      <style>{`
        .dide-drawing-canvas-container {
          position: fixed;
          top: 0;
          left: 0;
          z-index: 2147483642;
        }

        .dide-drawing-canvas {
          position: fixed;
          top: 0;
          left: 0;
          cursor: crosshair;
          transition: opacity var(--dide-duration) var(--dide-ease);
        }

        .dide-drawing-canvas.hidden {
          opacity: 0.1;
          pointer-events: none;
        }

        /* Drawing toolbar */
        .dide-drawing-toolbar {
          position: fixed;
          top: var(--dide-space-4);
          left: 50%;
          transform: translateX(-50%);
          background: var(--dide-cream-bg);
          border: 1px solid var(--dide-cream-border);
          border-radius: var(--dide-radius);
          box-shadow: var(--dide-shadow-lg);
          z-index: 2147483645;
          display: flex;
          align-items: center;
          gap: var(--dide-space-3);
          padding: var(--dide-space-3);
          flex-wrap: wrap;
          max-width: 90vw;
        }

        .toolbar-group {
          display: flex;
          align-items: center;
          gap: var(--dide-space-2);
        }

        .tool-label {
          font-size: 11px;
          font-weight: 600;
          color: var(--dide-cream-text-secondary);
          text-transform: uppercase;
          letter-spacing: 0.05em;
          white-space: nowrap;
        }

        .mode-buttons {
          display: flex;
          gap: 4px;
        }

        .mode-button {
          padding: 4px 12px;
          background: var(--dide-cream-surface);
          border: 1px solid var(--dide-cream-border);
          border-radius: var(--dide-radius-sm);
          color: var(--dide-cream-text-secondary);
          font-size: 12px;
          cursor: pointer;
          transition: all var(--dide-duration) var(--dide-ease);
          font-weight: 500;
        }

        .mode-button:hover {
          background: var(--dide-cream-bg);
          border-color: var(--dide-cream-accent);
        }

        .mode-button.active {
          background: var(--dide-cream-accent-muted);
          border-color: var(--dide-cream-accent);
          color: var(--dide-cream-accent);
        }

        .color-inputs {
          display: flex;
          align-items: center;
          gap: 8px;
        }

        .color-picker {
          width: 32px;
          height: 32px;
          border: 1px solid var(--dide-cream-border);
          border-radius: var(--dide-radius-sm);
          cursor: pointer;
          padding: 2px;
        }

        .color-value {
          font-family: var(--dide-mono);
          font-size: 11px;
          color: var(--dide-cream-text-secondary);
        }

        .size-slider {
          width: 80px;
          cursor: pointer;
        }

        .size-value {
          font-size: 11px;
          color: var(--dide-cream-text-secondary);
          min-width: 30px;
        }

        .toolbar-icon-button {
          display: flex;
          align-items: center;
          justify-content: center;
          width: 32px;
          height: 32px;
          background: var(--dide-cream-surface);
          border: 1px solid var(--dide-cream-border);
          border-radius: var(--dide-radius-sm);
          color: var(--dide-cream-text-secondary);
          cursor: pointer;
          transition: all var(--dide-duration) var(--dide-ease);
          padding: 0;
          margin: 0;
        }

        .toolbar-icon-button:hover {
          background: var(--dide-cream-bg);
          border-color: var(--dide-cream-text-secondary);
          color: var(--dide-cream-text);
        }

        .toolbar-icon-button.success {
          border-color: var(--dide-cream-ok);
          color: var(--dide-cream-ok);
        }

        .toolbar-icon-button.success:hover {
          background: rgba(107, 142, 111, 0.1);
        }

        .toolbar-icon-button.warning {
          border-color: var(--dide-cream-warn);
          color: var(--dide-cream-warn);
        }

        .toolbar-icon-button.warning:hover {
          background: rgba(200, 154, 96, 0.1);
        }

        .selected-element-info {
          display: flex;
          gap: 8px;
          padding: 0 var(--dide-space-2);
          border-left: 1px solid var(--dide-cream-border);
          font-size: 11px;
        }

        .element-tag {
          font-family: var(--dide-mono);
          color: var(--dide-cream-text);
          font-weight: 600;
        }

        .element-class {
          color: var(--dide-cream-text-secondary);
          font-size: 10px;
          max-width: 150px;
          overflow: hidden;
          text-overflow: ellipsis;
          white-space: nowrap;
        }

        .toolbar-close {
          margin-left: auto;
          width: 32px;
          height: 32px;
          background: transparent;
          border: none;
          color: var(--dide-cream-text-secondary);
          cursor: pointer;
          font-size: 20px;
          padding: 0;
          margin: 0;
          transition: color var(--dide-duration) var(--dide-ease);
        }

        .toolbar-close:hover {
          color: var(--dide-cream-error);
        }
      `}</style>
    </div>
  )
}
