import React, { useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { GitCompareArrows, MessageSquareText, PanelsTopLeft, X } from 'lucide-react';
import type { VersionRecord } from '../../protocol.js';
import { FRAME_FADE, FRAME_REDUCED, FRAME_SPRING } from './frame-motion.js';

interface VersionRailProps {
  versions: VersionRecord[];
  selectedId?: string;
  daemonBase: string;
  onSelect: (version: VersionRecord) => void;
  onOpenEvidence: (version: VersionRecord) => void;
  onCompare: (version: VersionRecord) => void;
  onRevise: (version: VersionRecord) => void;
}

function tickScale(index: number, activeIndex: number) {
  const distance = Math.abs(index - activeIndex);
  if (distance === 0) return 1;
  if (distance === 1) return 0.68;
  if (distance === 2) return 0.44;
  return 0.25;
}

export function VersionRail({
  versions,
  selectedId,
  daemonBase,
  onSelect,
  onOpenEvidence,
  onCompare,
  onRevise
}: VersionRailProps) {
  const [previewId, setPreviewId] = useState<string | null>(null);
  const [pinnedId, setPinnedId] = useState<string | null>(null);
  const buttonRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const reducedMotion = useReducedMotion();
  const orderedVersions = useMemo(() => [...versions].reverse(), [versions]);
  const selectedIndex = Math.max(0, orderedVersions.findIndex((version) => version.id === selectedId));
  const activeId = previewId ?? pinnedId ?? selectedId ?? orderedVersions[0]?.id;
  const activeIndex = Math.max(0, orderedVersions.findIndex((version) => version.id === activeId));
  const activeVersion = orderedVersions.find((version) => version.id === activeId);

  const moveFocus = (index: number) => {
    const nextIndex = Math.max(0, Math.min(orderedVersions.length - 1, index));
    const version = orderedVersions[nextIndex];
    if (!version) return;
    buttonRefs.current[nextIndex]?.focus();
    setPreviewId(version.id);
  };

  if (versions.length === 0) {
    return (
      <div className="dide-version-rail dide-version-rail-empty" aria-label="Version navigation">
        <span className="dide-version-rail-caption">Versions</span>
        <div aria-hidden="true">{Array.from({ length: 7 }, (_, index) => <i key={index} style={{ '--dide-tick-scale': 0.25 + (index === 3 ? 0.35 : 0) } as React.CSSProperties} />)}</div>
      </div>
    );
  }

  return (
    <nav
      className="dide-version-rail"
      aria-label="Version navigation"
      onPointerLeave={() => setPreviewId(null)}
      onKeyDown={(event) => {
        if (event.key === 'Escape') {
          setPinnedId(null);
          setPreviewId(null);
          buttonRefs.current[selectedIndex]?.focus();
        }
      }}
    >
      <span className="dide-version-rail-caption">Versions</span>
      <div className="dide-version-ticks">
        {orderedVersions.map((version, index) => {
          const isSelected = version.id === selectedId;
          const isActive = version.id === activeId;
          return (
            <button
              key={version.id}
              ref={(element) => { buttonRefs.current[index] = element; }}
              className="dide-version-tick"
              data-selected={isSelected}
              data-active={isActive}
              aria-label={`${version.name}, ${new Date(version.timestamp).toLocaleString()}`}
              aria-current={isSelected ? 'step' : undefined}
              tabIndex={isSelected || (!selectedId && index === 0) ? 0 : -1}
              style={{ '--dide-tick-scale': tickScale(index, activeIndex) } as React.CSSProperties}
              onPointerEnter={() => setPreviewId(version.id)}
              onFocus={() => setPreviewId(version.id)}
              onBlur={(event) => {
                if (!event.currentTarget.parentElement?.parentElement?.contains(event.relatedTarget)) setPreviewId(null);
              }}
              onClick={() => {
                setPinnedId(version.id);
                setPreviewId(version.id);
                onSelect(version);
              }}
              onKeyDown={(event) => {
                if (event.key === 'ArrowDown' || event.key === 'ArrowRight') {
                  event.preventDefault();
                  moveFocus(index + 1);
                } else if (event.key === 'ArrowUp' || event.key === 'ArrowLeft') {
                  event.preventDefault();
                  moveFocus(index - 1);
                } else if (event.key === 'Home') {
                  event.preventDefault();
                  moveFocus(0);
                } else if (event.key === 'End') {
                  event.preventDefault();
                  moveFocus(orderedVersions.length - 1);
                }
              }}
            >
              <motion.span
                layout
                transition={reducedMotion ? FRAME_REDUCED : FRAME_SPRING}
                aria-hidden="true"
              />
            </button>
          );
        })}
      </div>

      <AnimatePresence>
        {activeVersion && (previewId || pinnedId) && (
          <motion.section
            key={activeVersion.id}
            className="dide-version-preview"
            initial={reducedMotion ? false : { opacity: 0, x: -8, scale: 0.985 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            exit={reducedMotion ? { opacity: 0 } : { opacity: 0, x: -6, scale: 0.99 }}
            transition={reducedMotion ? FRAME_REDUCED : FRAME_FADE}
            aria-label={`Preview ${activeVersion.name}`}
          >
            <div className="dide-version-preview-media">
              <img src={`${daemonBase}${activeVersion.screenshotPath}`} alt={`Screenshot of ${activeVersion.name}`} />
              <span data-status={activeVersion.status}>{activeVersion.status ?? 'draft'}</span>
            </div>
            <header>
              <div>
                <strong>{activeVersion.name}</strong>
                <time>{new Date(activeVersion.timestamp).toLocaleString()}</time>
              </div>
              {pinnedId && (
                <button onClick={() => { setPinnedId(null); setPreviewId(null); }} aria-label="Close pinned version preview">
                  <X size={12} />
                </button>
              )}
            </header>
            {activeVersion.note && <p>{activeVersion.note}</p>}
            <div className="dide-version-preview-facts">
              <span>{activeVersion.audit ? `${activeVersion.audit.health}/100 health` : 'not audited'}</span>
              <span>{activeVersion.evidence?.messageCount ?? 0} messages</span>
              <span>{activeVersion.workspaceCaptured ? 'source captured' : 'visual only'}</span>
            </div>
            <div className="dide-version-preview-actions">
              <button onClick={() => onOpenEvidence(activeVersion)}><PanelsTopLeft size={11} />Evidence</button>
              <button onClick={() => onCompare(activeVersion)}><GitCompareArrows size={11} />Compare</button>
              <button onClick={() => onRevise(activeVersion)}><MessageSquareText size={11} />Revise</button>
            </div>
          </motion.section>
        )}
      </AnimatePresence>
    </nav>
  );
}

