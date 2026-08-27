'use client';

import { useGSAP } from '@gsap/react';
import { FieldworkMark } from '@kevinliu/fieldwork/brand';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useLenis } from 'lenis/react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { useEffect, useMemo, useRef, useState, type CSSProperties } from 'react';
import { SmoothScroll } from './SmoothScroll';

type CapabilityStage = 'build' | 'motion' | 'improve' | 'verify' | 'artifact';

export interface ShowcaseCapability {
  id: string;
  name: string;
  stage: CapabilityStage;
  status: 'native' | 'installed' | 'reference' | 'planned';
  invocation: string;
  description: string;
  outputs: string[];
}

interface SiteExperienceProps {
  capabilities: ShowcaseCapability[];
}

const chapters = [
  {
    stage: 'build' as const,
    index: '01',
    verb: 'Inspect',
    title: 'Start inside the product, not beside it.',
    copy: 'Select the exact DOM element. Fieldwork keeps its selector, computed system, component context, and page state attached to the decision.',
    metric: 'Live DOM',
    signal: 'button[data-action="ship"]'
  },
  {
    stage: 'motion' as const,
    index: '02',
    verb: 'Direct',
    title: 'Make motion inspectable.',
    copy: 'Inventory CSS, Motion, and GSAP behavior. Scrub one timeline, compare the transition, and state what the movement is doing before keeping it.',
    metric: '240 ms',
    signal: 'enter → settle → respond'
  },
  {
    stage: 'improve' as const,
    index: '03',
    verb: 'Improve',
    title: 'Turn taste into precise work.',
    copy: 'Load spacing, hierarchy, color, typography, and interaction passes into the brief. The agent receives decisions and required proof—not a vague request to polish.',
    metric: '8 px',
    signal: 'rhythm / contrast / feedback'
  },
  {
    stage: 'verify' as const,
    index: '04',
    verb: 'Verify',
    title: 'Review the rendered truth.',
    copy: 'Run real-app QA, accessibility, design review, and React health checks. Findings stay linked to screenshots, viewports, and the exact surface that failed.',
    metric: 'A−',
    signal: 'desktop + mobile + reduced motion'
  },
  {
    stage: 'artifact' as const,
    index: '05',
    verb: 'Preserve',
    title: 'Ship a decision trail, not a screenshot pile.',
    copy: 'Capture a reversible version, promote the approved brief into the design contract, and leave the next agent an executable capability loadout.',
    metric: 'v12',
    signal: 'brief → proof → source → contract'
  }
];

const stageLabels: Record<CapabilityStage, string> = {
  build: 'Build',
  motion: 'Motion',
  improve: 'Improve',
  verify: 'Verify',
  artifact: 'Artifact'
};

const stageTints: Record<CapabilityStage, string> = {
  build: '#dce9ff',
  motion: '#ffdf78',
  improve: '#ff6a45',
  verify: '#c8f04c',
  artifact: '#d8c8ff'
};

const stageFlows: Record<CapabilityStage, [string, string, string]> = {
  build: ['Live DOM', 'Element context', 'Executable brief'],
  motion: ['Interaction', 'Motion intent', 'Testable timeline'],
  improve: ['Visual issue', 'Specific decision', 'Precise edit'],
  verify: ['Changed UI', 'Browser proof', 'QA verdict'],
  artifact: ['Approved state', 'Named version', 'Design contract']
};

const engineNodes = [
  { name: 'Visual context', detail: 'See', description: 'Rendered pixels, layout, and page state.', x: 50, y: 10 },
  { name: 'Live DOM', detail: 'Inspect', description: 'Selectors, components, and computed styles.', x: 16, y: 27 },
  { name: 'Motion', detail: 'Direct', description: 'Timelines, easing, and interaction intent.', x: 84, y: 27 },
  { name: 'Tokens', detail: 'Shape', description: 'Type, color, space, radius, and depth.', x: 13, y: 57 },
  { name: 'Page audit', detail: 'Verify', description: 'Quality checks against the rendered truth.', x: 87, y: 57 },
  { name: 'Components', detail: 'Route', description: 'The right primitive for the exact job.', x: 20, y: 86 },
  { name: 'Versions', detail: 'Restore', description: 'Named, reversible visual checkpoints.', x: 50, y: 92 },
  { name: 'Evidence', detail: 'Prove', description: 'Screenshots and receipts attached to decisions.', x: 80, y: 86 }
];

const stageInterfaces: Record<CapabilityStage, {
  tool: string;
  glyph: string;
  selector: string;
  finding: string;
  action: string;
  receipt: string;
}> = {
  build: {
    tool: 'DOM', glyph: '⌖', selector: 'button[data-action="ship"]',
    finding: 'Primary action selected', action: 'Attach component context', receipt: '12 styles · 4 tokens'
  },
  motion: {
    tool: 'Motion', glyph: '↝', selector: 'timeline.hero-enter',
    finding: 'Entrance feels one beat late', action: 'Tighten settle to 240 ms', receipt: 'GSAP · 3 key states'
  },
  improve: {
    tool: 'Polish', glyph: '✦', selector: '.product-card:nth-child(2)',
    finding: 'Hierarchy competes with CTA', action: 'Reduce surface contrast', receipt: '6 spacing decisions'
  },
  verify: {
    tool: 'Audit', glyph: '✓', selector: 'main[data-product]',
    finding: 'Desktop and mobile pass', action: 'Promote verified state', receipt: 'A− · 0 blockers'
  },
  artifact: {
    tool: 'Version', glyph: '◫', selector: 'fieldwork/version/v12',
    finding: 'Decision trail complete', action: 'Save approved checkpoint', receipt: 'v12 · 3 receipts'
  }
};

function Arrow({ direction = 'down' }: { direction?: 'down' | 'right' }) {
  return (
    <svg className={`arrow arrow-${direction}`} viewBox="0 0 24 24" aria-hidden="true">
      <path d="M12 3v17M6 14l6 6 6-6" />
    </svg>
  );
}

function Wordmark() {
  return (
    <a className="wordmark" href="#top" aria-label="Fieldwork home">
      <span className="wordmark-mark"><FieldworkMark /></span>
      <span>Fieldwork</span>
      <sup>Beta</sup>
    </a>
  );
}

function ProductCanvas({ activeStage, onStageChange }: { activeStage: CapabilityStage; onStageChange?: (stage: CapabilityStage) => void }) {
  const stageIndex = chapters.findIndex((chapter) => chapter.stage === activeStage);
  const flow = stageFlows[activeStage];
  const activeInterface = stageInterfaces[activeStage];

  return (
    <div className="product-canvas" data-stage={activeStage} aria-label={`Fieldwork ${stageLabels[activeStage]} interface demonstration`}>
      <div className="browser-chrome">
        <span className="traffic"><i /><i /><i /></span>
        <span className="address">fieldwork.local / live-product</span>
        <span className="live-dot">Rendered</span>
      </div>
      <div className="demo-workspace">
        <div className="demo-page" data-demo-page>
          <header className="demo-page-nav"><b>NORTH/STAR</b><nav><span>Platform</span><span>Changelog</span><i /></nav></header>
          <section className="demo-page-hero">
            <p>Tools for precise teams</p>
            <h3>Ship the interface<br />you actually meant.</h3>
            <div><button type="button">Start building <span>↗</span></button><span>View the system</span></div>
          </section>
          <div className="demo-page-grid">
            <article><span>01</span><strong>One source</strong><p>Context stays attached.</p></article>
            <article><span>02</span><strong>Fast passes</strong><p>Decisions become edits.</p></article>
            <article><span>03</span><strong>Visible proof</strong><p>Every state is reviewable.</p></article>
          </div>
          <div className="demo-dom-selection" aria-hidden="true"><i /><i /><i /><i /><span>{activeInterface.selector}</span></div>
          <svg className="demo-motion-curve" viewBox="0 0 420 140" preserveAspectRatio="none" aria-hidden="true">
            <path d="M12 118 C92 116 105 24 194 34 S306 130 408 22" />
            <circle cx="12" cy="118" r="4" /><circle cx="194" cy="34" r="4" /><circle cx="408" cy="22" r="4" />
          </svg>
          <div className="demo-audit-stamp" aria-hidden="true"><strong>A−</strong><span>rendered QA</span></div>
          <div className="demo-version-stack" aria-hidden="true"><i>v10</i><i>v11</i><strong>v12</strong></div>
        </div>

        <div className="demo-frame-top">
          <span><FieldworkMark /><strong>Fieldwork</strong></span>
          <b>{activeInterface.tool}<small>live mode</small></b>
          <i><em />live</i>
        </div>
        <div className="demo-version-spine" aria-label="Visual version history">
          {[0, 1, 2, 3, 4].map((index) => <i className={index === stageIndex ? 'is-active' : ''} style={{ '--tick': `${42 + index * 10}%` } as CSSProperties} key={index} />)}
        </div>
        <aside className="demo-context-rail">
          <div className="demo-context-head"><span>Context rail</span><strong>{stageLabels[activeStage]}</strong><b>{String(stageIndex + 1).padStart(2, '0')} / 05</b></div>
          <div className="demo-context-status"><i />Agent sees this state</div>
          <div className="demo-context-target"><span>Selected DOM</span><code>{activeInterface.selector}</code></div>
          <div className="demo-context-finding"><span>Finding</span><strong>{activeInterface.finding}</strong><p>{activeInterface.action}</p></div>
          <div className="demo-flow-receipt">
            {flow.map((label, index) => <div key={label}><i>{index + 1}</i><span>{label}</span>{index < 2 && <b>↓</b>}</div>)}
          </div>
          <div className="demo-context-proof"><span>Receipt</span><strong>{activeInterface.receipt}</strong></div>
        </aside>
        <div className="demo-chat-capsule"><i />{activeInterface.finding}<b>⌃</b></div>
        <div className="demo-tool-dock" role="group" aria-label="Change Fieldwork demonstration mode">
          {chapters.map((chapter) => (
            <button
              type="button"
              data-testid={`demo-mode-${chapter.stage}`}
              className={chapter.stage === activeStage ? 'is-active' : ''}
              aria-pressed={chapter.stage === activeStage}
              onClick={() => onStageChange?.(chapter.stage)}
              disabled={!onStageChange}
              key={chapter.stage}
            >
              <span>{stageInterfaces[chapter.stage].glyph}</span><b>{stageInterfaces[chapter.stage].tool}</b>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

function HeroSignalField() {
  const [activeEngine, setActiveEngine] = useState(0);
  const selected = engineNodes[activeEngine];

  return (
    <div className="hero-signal-field" aria-label="Fieldwork agent connected to eight design engines">
        <svg className="hero-signal-lines" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
          {engineNodes.map((engine, index) => (
            <line
              key={engine.name}
              className="hero-signal-line"
              data-active={index === activeEngine}
              x1="50"
              y1="51"
              x2={engine.x}
              y2={engine.y}
              style={{ animationDelay: `${index * -0.21}s` }}
            />
          ))}
        </svg>
        <div className="hero-agent-core" key={selected.name}>
          <FieldworkMark />
          <span><strong>{selected.name}</strong><small>{selected.description}</small></span>
        </div>
        {engineNodes.map((engine, index) => (
          <button
            type="button"
            className="hero-engine-node"
            data-active={index === activeEngine}
            aria-pressed={index === activeEngine}
            onClick={() => setActiveEngine(index)}
            onMouseEnter={() => setActiveEngine(index)}
            onFocus={() => setActiveEngine(index)}
            style={{ '--engine-x': `${engine.x}%`, '--engine-y': `${engine.y}%`, '--engine-delay': `${index * 35}ms` } as CSSProperties}
            key={engine.name}
          >
            <i />
            <span><strong>{engine.name}</strong><small>{engine.detail}</small></span>
          </button>
        ))}
      <div className="hero-signal-caption"><span>Rendered product</span><i /><span>Decision context</span><i /><span>Agent execution</span></div>
    </div>
  );
}

function CapabilityAtlas({ capabilities }: { capabilities: ShowcaseCapability[] }) {
  const [filter, setFilter] = useState<'all' | CapabilityStage>('all');
  const reducedMotion = useReducedMotion();
  const visible = useMemo(
    () => filter === 'all' ? capabilities : capabilities.filter((capability) => capability.stage === filter),
    [capabilities, filter]
  );

  return (
    <section className="atlas section-rail" id="capabilities">
      <div className="section-kicker"><span>Capability atlas</span><span>{capabilities.length} executable routes</span></div>
      <div className="atlas-heading">
        <h2>Bring the right expert<br />into the brief.</h2>
        <p>Every route states its job, invocation, expected artifact, and provenance. Load only what the decision needs.</p>
      </div>
      <div className="filter-row" role="group" aria-label="Filter capabilities by phase">
        {(['all', 'build', 'motion', 'improve', 'verify', 'artifact'] as const).map((stage) => (
          <button
            type="button"
            className={filter === stage ? 'is-active' : ''}
            aria-pressed={filter === stage}
            onClick={() => setFilter(stage)}
            key={stage}
          >
            {stage === 'all' ? 'All routes' : stageLabels[stage]}
            <span>{stage === 'all' ? capabilities.length : capabilities.filter((item) => item.stage === stage).length}</span>
          </button>
        ))}
      </div>
      <motion.div className="capability-grid" layout={!reducedMotion}>
        <AnimatePresence mode="popLayout" initial={false}>
          {visible.map((capability, index) => (
            <motion.article
              className="capability-card"
              key={capability.id}
              layout={!reducedMotion}
              initial={reducedMotion ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reducedMotion ? undefined : { opacity: 0, y: -8 }}
              transition={{ duration: 0.15, delay: Math.min(index * 0.012, 0.08), ease: [0.22, 1, 0.36, 1] }}
            >
              <div className="card-meta"><span style={{ background: stageTints[capability.stage] }}>{stageLabels[capability.stage]}</span><i>{capability.status}</i></div>
              <h3>{capability.name}</h3>
              <p>{capability.description}</p>
              <div className="card-output"><span>Produces</span><strong>{capability.outputs.slice(0, 2).join(' + ')}</strong></div>
              <code>{capability.invocation}</code>
            </motion.article>
          ))}
        </AnimatePresence>
      </motion.div>
    </section>
  );
}

function Experience({ capabilities }: SiteExperienceProps) {
  const root = useRef<HTMLElement>(null);
  const film = useRef<HTMLElement>(null);
  const [activeChapter, setActiveChapter] = useState(0);
  const [lastChapter, setLastChapter] = useState(0);
  const [frameOpen, setFrameOpen] = useState(false);
  const [demoStage, setDemoStage] = useState<CapabilityStage>('build');
  const lenis = useLenis();
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    const syncFrameState = (event: Event) => {
      const detail = (event as CustomEvent<{ open?: boolean }>).detail;
      if (typeof detail?.open === 'boolean') setFrameOpen(detail.open);
    };
    window.addEventListener('fieldwork:state', syncFrameState);
    window.dispatchEvent(new Event('fieldwork:query'));
    return () => window.removeEventListener('fieldwork:state', syncFrameState);
  }, []);

  useGSAP(() => {
    gsap.registerPlugin(ScrollTrigger, useGSAP);

    gsap.set('.hero-word', { yPercent: 112, rotate: 2 });
    gsap.set('.hero-product', { y: 32, opacity: 0, rotateX: -3 });
    const entrance = gsap.timeline({ defaults: { ease: 'power4.out' } });
    entrance
      .to('.hero-word', { yPercent: 0, rotate: 0, duration: 0.54, stagger: 0.035 })
      .to('.hero-intro, .hero-actions, .hero-scroll', { opacity: 1, y: 0, duration: 0.3, stagger: 0.04 }, '-=.32')
      .to('.hero-product', { opacity: 1, y: 0, rotateX: 0, duration: 0.46 }, '-=.28');

    if (reducedMotion || !film.current) return;

    const chapterNodes = gsap.utils.toArray<HTMLElement>('.capability-chapter', film.current);
    gsap.set(chapterNodes.slice(1), { autoAlpha: 0, y: 24 });

    const timeline = gsap.timeline({
      scrollTrigger: {
        trigger: film.current,
        start: 'top top',
        end: `+=${chapters.length * 92}%`,
        pin: '.film-pin',
        scrub: 0.34,
        anticipatePin: 1,
        invalidateOnRefresh: true,
        snap: {
          snapTo: 1 / (chapters.length - 1),
          duration: { min: 0.1, max: 0.22 },
          delay: 0.03,
          ease: 'power2.out'
        },
        onUpdate: ({ progress }) => {
          const next = Math.min(chapters.length - 1, Math.round(progress * (chapters.length - 1)));
          setActiveChapter((current) => {
            if (current !== next) setLastChapter(current);
            return next;
          });
          gsap.set('.film-progress-fill', { scaleX: progress });
        }
      }
    });

    chapterNodes.forEach((node, index) => {
      if (index === 0) return;
      const position = index;
      timeline
        .to(chapterNodes[index - 1], { autoAlpha: 0, y: -20, duration: 0.15, ease: 'power2.in' }, position - 0.2)
        .to(node, { autoAlpha: 1, y: 0, duration: 0.19, ease: 'power3.out' }, position - 0.02);
    });

    return () => timeline.scrollTrigger?.kill();
  }, { scope: root, dependencies: [reducedMotion] });

  const scrollToFilm = () => {
    if (lenis) {
      lenis.scrollTo('#film', { offset: 1, duration: 0.72, lock: true });
    } else {
      document.querySelector('#film')?.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth' });
    }
  };

  const toggleFieldwork = () => {
    const nextOpen = !frameOpen;
    window.dispatchEvent(new Event(nextOpen ? 'fieldwork:open' : 'fieldwork:close'));
    setFrameOpen(nextOpen);
  };

  return (
    <main ref={root} id="top" data-frame-open={frameOpen}>
      <header className="site-header">
        <Wordmark />
        <nav aria-label="Primary navigation">
          <a href="#film">How it works</a>
          <a href="#capabilities">Capabilities</a>
          <a href="#install">Install</a>
        </nav>
        <button className="header-cta" type="button" onClick={toggleFieldwork} aria-pressed={frameOpen}>
          <span>{frameOpen ? 'Close Fieldwork' : 'Try it out'}</span><span>{frameOpen ? '×' : '↗'}</span>
        </button>
      </header>

      <section className="hero section-rail" aria-labelledby="hero-title">
        <div className="hatch-band hatch-band-top" aria-hidden="true"><i /><i /></div>
        <div className="hero-grid">
          <div className="hero-copy">
            <p className="hero-intro">Visual development for coding agents</p>
            <h1 id="hero-title" aria-label="See every design decision before your agent ships it">
              <span className="hero-line">
                {['See', 'every', 'design', 'decision'].map((word) => (
                  <span className="word-clip" key={word}><i className="hero-word">{word}</i></span>
                ))}
              </span>
              <span className="hero-line">
                {['before', 'your', 'agent', 'ships', 'it.'].map((word) => (
                  <span className="word-clip" key={word}><i className="hero-word">{word}</i></span>
                ))}
              </span>
            </h1>
            <p className="hero-sidecopy hero-intro">Fieldwork reads the live interface, captures the exact visual context, and gives your coding agent a decision it can execute and prove.</p>
            <div className="hero-actions">
              <button className="try-fieldwork" type="button" onClick={toggleFieldwork} aria-pressed={frameOpen}>
                <span>{frameOpen ? 'Close Fieldwork' : 'Try it out'}</span><Arrow direction="right" />
              </button>
              <button className="secondary-action" type="button" onClick={scrollToFilm}>See how it works <Arrow direction="right" /></button>
            </div>
          </div>
          <div className="hero-aside hero-intro">
            <HeroSignalField />
          </div>
        </div>
        <div className="hatch-band hatch-band-middle" aria-hidden="true"><i /><i /></div>
        <div className="hero-product-stage">
          <div className="hero-product"><ProductCanvas activeStage={demoStage} onStageChange={setDemoStage} /></div>
        </div>
        <button className="hero-scroll" type="button" onClick={scrollToFilm}>
          <span>Scroll to operate the workflow</span><Arrow />
        </button>
      </section>

      <section className="film" id="film" ref={film} aria-label="Fieldwork workflow demonstration">
        <div className="film-pin section-rail">
          <div className="film-progress"><i className="film-progress-fill" /></div>
          <div className="section-kicker film-kicker"><span>Operate the workflow</span><span>{chapters[activeChapter].index} / 05</span></div>
          <div className="film-layout">
            <div className="film-story" aria-live="polite">
              {chapters.map((chapter, index) => (
                <article className="capability-chapter" data-active={activeChapter === index} aria-hidden={!reducedMotion && activeChapter !== index} key={chapter.stage}>
                  <div className="chapter-meta"><span style={{ background: stageTints[chapter.stage] }}>{chapter.verb}</span><i>{chapter.metric}</i></div>
                  <h2>{chapter.title}</h2>
                  <p>{chapter.copy}</p>
                  <code>{chapter.signal}</code>
                </article>
              ))}
            </div>
            <div className="film-canvas-wrap">
              <ProductCanvas activeStage={chapters[activeChapter].stage} />
              <AnimatePresence initial={false} custom={activeChapter > lastChapter ? 1 : -1}>
                <motion.div
                  className="scene-label"
                  key={chapters[activeChapter].stage}
                  custom={activeChapter > lastChapter ? 1 : -1}
                  variants={{
                    enter: (direction: number) => ({ opacity: 0, y: 8 * direction, filter: 'blur(4px)' }),
                    center: { opacity: 1, y: 0, filter: 'blur(0px)' },
                    exit: (direction: number) => ({ opacity: 0, y: -6 * direction, filter: 'blur(3px)' })
                  }}
                  initial="enter"
                  animate="center"
                  exit="exit"
                  transition={{ duration: reducedMotion ? 0 : 0.16, ease: [0.22, 1, 0.36, 1] }}
                >
                  {chapters[activeChapter].verb} mode
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
          <div className="film-scroll-cue" aria-hidden="true"><span>{activeChapter === chapters.length - 1 ? 'Release to explore' : 'Keep scrolling to operate'}</span><Arrow /></div>
        </div>
      </section>

      <section className="loop section-rail" aria-labelledby="loop-title">
        <div className="section-kicker"><span>The decision loop</span><span>One continuous source of truth</span></div>
        <div className="loop-title-row"><h2 id="loop-title">See it. Decide it.<br />Prove it. Keep it.</h2><p>Fieldwork carries the decision from the rendered element to the next agent—and back into the product contract.</p></div>
        <ol className="loop-track">
          {['Select DOM', 'Attach context', 'Direct agent', 'Review proof', 'Promote version'].map((label, index) => (
            <li key={label}><span>{String(index + 1).padStart(2, '0')}</span><strong>{label}</strong><i>→</i></li>
          ))}
        </ol>
      </section>

      <CapabilityAtlas capabilities={capabilities} />

      <section className="install section-rail" id="install">
        <div className="install-art" aria-hidden="true"><span>F</span><i /><i /><i /></div>
        <div className="install-copy">
          <p>Put it on the product you are building.</p>
          <h2>Your app stays the canvas.</h2>
          <div className="command"><code>npm install @kevinliu/fieldwork</code><button type="button" onClick={() => navigator.clipboard?.writeText('npm install @kevinliu/fieldwork')}>Copy</button></div>
          <div className="install-links"><a href="https://github.com/Kevin-Liu-01/fieldwork">View source ↗</a><a href="#top">Back to top ↑</a></div>
        </div>
      </section>

      <footer className="site-footer section-rail"><Wordmark /><p>Visual development for agents and the people directing them.</p><span>© 2026 / Los Angeles</span></footer>
    </main>
  );
}

export function SiteExperience(props: SiteExperienceProps) {
  return <SmoothScroll><Experience {...props} /></SmoothScroll>;
}
