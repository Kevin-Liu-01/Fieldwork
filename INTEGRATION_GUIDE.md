# Integration Guide: Sigil Tokens & Evaluator v2

**How to wire Kevin's actual design system into the existing Design IDE overlay**

---

## Step 1: Update Dependencies

Add the new evaluator and token system to your imports in `src/overlay/DesignIDEPanel.tsx`:

```typescript
// Old imports (keep these)
import { DesignSystemEvaluator as OldEvaluator } from '../designSystemEvaluator.js'

// New imports (add these)
import { DesignSystemEvaluator } from '../designSystemEvaluator-v2.js'
import { SIGIL_TOKENS, getTokensByCategory, findNearestSpacingToken } from '../sigil-tokens.js'
import { getComponentLibrariesFor, getRecommendedLibrary } from '../componentLibrary-v2.js'
```

---

## Step 2: Initialize the v2 Evaluator

In the `AuditTab` component, replace the old evaluator initialization:

```typescript
// Old
const [evaluator] = useState(() => new OldEvaluator(designSystem))

// New
const [evaluator] = useState(() => new DesignSystemEvaluator({
  enforceRules: {
    banHardcodedColors: true,
    banArbitrarySpacing: true,
    banRandomZIndex: true,
    banViewportScaledFonts: true,
    banViewportTransition: true,
    requireLoadingStates: false,
    requireErrorStates: false,
  }
}))
```

---

## Step 3: Display Token Coverage Metrics

Add a new section to the audit results to show token coverage:

```typescript
// In AuditTab component, add after violation list:

<div className="dide-audit-coverage">
  <h4>Token Coverage</h4>
  
  <div className="coverage-item">
    <label>Overall</label>
    <div className="progress-bar">
      <div 
        className="progress-fill" 
        style={{ width: `${audit.tokenCoverage.overall}%` }}
      />
      <span>{audit.tokenCoverage.overall.toFixed(0)}%</span>
    </div>
  </div>

  <div className="coverage-grid">
    <div className="coverage-item">
      <label>Colors</label>
      <progress value={audit.tokenCoverage.colors} max="5" />
      <span>{audit.tokenCoverage.colors} tokens</span>
    </div>
    <div className="coverage-item">
      <label>Spacing</label>
      <progress value={audit.tokenCoverage.spacing} max="5" />
      <span>{audit.tokenCoverage.spacing} tokens</span>
    </div>
    <div className="coverage-item">
      <label>Radius</label>
      <progress value={audit.tokenCoverage.radius} max="3" />
      <span>{audit.tokenCoverage.radius} tokens</span>
    </div>
    <div className="coverage-item">
      <label>Typography</label>
      <progress value={audit.tokenCoverage.typography} max="4" />
      <span>{audit.tokenCoverage.typography} tokens</span>
    </div>
    <div className="coverage-item">
      <label>Motion</label>
      <progress value={audit.tokenCoverage.motion} max="3" />
      <span>{audit.tokenCoverage.motion} tokens</span>
    </div>
  </div>
</div>

// Add CSS to cream-theme.css.ts:
.dide-audit-coverage {
  padding: var(--dide-space-4);
  border-top: 1px solid var(--dide-cream-border);
  margin-top: var(--dide-space-4);
  font-size: 12px;
}

.dide-audit-coverage h4 {
  margin: 0 0 var(--dide-space-3) 0;
  font-size: 13px;
  font-weight: 600;
  color: var(--dide-cream-text);
}

.coverage-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: var(--dide-space-3);
}

.coverage-item {
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.coverage-item label {
  font-size: 11px;
  font-weight: 500;
  color: var(--dide-cream-text-secondary);
  text-transform: uppercase;
  letter-spacing: 0.05em;
}

.coverage-item progress {
  width: 100%;
  height: 4px;
  border-radius: 2px;
  background: var(--dide-cream-border);
}

.coverage-item progress::-webkit-progress-bar {
  background: var(--dide-cream-border);
  border-radius: 2px;
}

.coverage-item progress::-webkit-progress-value {
  background: var(--dide-cream-accent);
  border-radius: 2px;
}

.progress-bar {
  position: relative;
  height: 6px;
  background: var(--dide-cream-border);
  border-radius: 3px;
  overflow: hidden;
}

.progress-fill {
  height: 100%;
  background: var(--dide-cream-accent);
  transition: width var(--dide-duration) var(--dide-ease);
}

.coverage-item span {
  font-size: 11px;
  color: var(--dide-cream-text-secondary);
}
```

---

## Step 4: Add Wiki Rule References to Violations

Update the violation display to show which design rule is being referenced:

```typescript
// In violation rendering:

<div className="dide-violation" data-severity={violation.severity}>
  <div className="violation-header">
    <span className="violation-type">{violation.type}</span>
    <span className="violation-severity">{violation.severity}</span>
  </div>
  
  <p className="violation-message">{violation.message}</p>
  
  <div className="violation-suggestion">
    <strong>Fix:</strong> {violation.suggestion}
  </div>

  {violation.rule && (
    <div className="violation-rule">
      <strong>Rule:</strong>{' '}
      <code>{violation.rule}</code>
      {' '}
      <a 
        href={`https://github.com/kevinliu/kevin-wiki/wiki/${violation.rule.split(':')[0]}`}
        target="_blank"
        rel="noopener noreferrer"
        title="View in wiki"
      >
        →
      </a>
    </div>
  )}
</div>

// Add CSS:
.violation-rule {
  margin-top: var(--dide-space-2);
  padding: var(--dide-space-2);
  background: var(--dide-cream-surface);
  border-left: 2px solid var(--dide-cream-accent);
  border-radius: var(--dide-radius-sm);
  font-size: 11px;
  color: var(--dide-cream-text-secondary);
}

.violation-rule code {
  font-family: var(--dide-mono);
  background: var(--dide-cream-surface-hover);
  padding: 2px 4px;
  border-radius: 3px;
  font-size: 10px;
}

.violation-rule a {
  color: var(--dide-cream-accent);
  text-decoration: none;
  font-weight: 600;
  margin-left: 4px;
}

.violation-rule a:hover {
  text-decoration: underline;
}
```

---

## Step 5: Update Component Suggestions

Replace component library suggestions with wiki-routed libraries:

```typescript
// In suggestion rendering:

const suggestions = audit.suggestions

return (
  <div className="dide-suggestions">
    <h4>Recommended Components</h4>
    
    {suggestions.length === 0 ? (
      <p className="dide-empty">No suggestions for this element</p>
    ) : (
      <div className="suggestion-list">
        {suggestions.map((suggestion, idx) => (
          <div key={idx} className="suggestion-card">
            <div className="suggestion-header">
              <h5>{suggestion.name}</h5>
              <span className="suggestion-tier">{suggestion.source}</span>
            </div>
            
            <p className="suggestion-reason">{suggestion.reason}</p>
            
            {suggestion.states.length > 0 && (
              <div className="suggestion-states">
                <strong>States:</strong>
                <div className="state-tags">
                  {suggestion.states.map(state => (
                    <span key={state} className="state-tag">{state}</span>
                  ))}
                </div>
              </div>
            )}
            
            <a 
              href={suggestion.url}
              target="_blank"
              rel="noopener noreferrer"
              className="suggestion-link"
            >
              Visit docs →
            </a>
          </div>
        ))}
      </div>
    )}
  </div>
)

// Add CSS:
.dide-suggestions {
  padding: var(--dide-space-4);
  border-top: 1px solid var(--dide-cream-border);
}

.dide-suggestions h4 {
  margin: 0 0 var(--dide-space-3) 0;
  font-size: 13px;
  font-weight: 600;
}

.suggestion-list {
  display: flex;
  flex-direction: column;
  gap: var(--dide-space-3);
}

.suggestion-card {
  padding: var(--dide-space-3);
  background: var(--dide-cream-surface);
  border: 1px solid var(--dide-cream-border);
  border-radius: var(--dide-radius);
  transition: all var(--dide-duration) var(--dide-ease);
}

.suggestion-card:hover {
  background: var(--dide-cream-surface-hover);
  border-color: var(--dide-cream-accent-muted);
}

.suggestion-header {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: var(--dide-space-2);
  margin-bottom: var(--dide-space-2);
}

.suggestion-header h5 {
  margin: 0;
  font-size: 13px;
  font-weight: 600;
  color: var(--dide-cream-text);
}

.suggestion-tier {
  font-size: 11px;
  font-weight: 500;
  color: var(--dide-cream-text-tertiary);
  background: var(--dide-cream-bg);
  padding: 2px 6px;
  border-radius: var(--dide-radius-sm);
}

.suggestion-reason {
  margin: 0 0 var(--dide-space-2) 0;
  font-size: 12px;
  color: var(--dide-cream-text-secondary);
  line-height: 1.4;
}

.suggestion-states {
  margin: var(--dide-space-2) 0;
  font-size: 11px;
  color: var(--dide-cream-text-secondary);
}

.state-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 4px;
  margin-top: 4px;
}

.state-tag {
  display: inline-block;
  background: var(--dide-cream-bg);
  color: var(--dide-cream-text-secondary);
  padding: 2px 6px;
  border-radius: 3px;
  font-size: 10px;
  font-family: var(--dide-mono);
}

.suggestion-link {
  display: inline-block;
  margin-top: var(--dide-space-2);
  color: var(--dide-cream-accent);
  font-size: 12px;
  font-weight: 500;
  text-decoration: none;
  transition: color var(--dide-duration) var(--dide-ease);
}

.suggestion-link:hover {
  color: var(--dide-cream-accent-hover);
  text-decoration: underline;
}

.dide-empty {
  color: var(--dide-cream-text-tertiary);
  font-style: italic;
  margin: var(--dide-space-2) 0;
}
```

---

## Step 6: Add Token Browser Tab (Optional)

Create a new "Tokens" tab to browse the Sigil system:

```typescript
// New TokenBrowserTab component

import { SIGIL_TOKENS, getTokensByCategory, getTokensByLayer } from '../sigil-tokens.js'

export function TokenBrowserTab() {
  const [view, setView] = React.useState<'category' | 'layer'>('category')
  const [selectedCategory, setSelectedCategory] = React.useState('color')

  const categories = Array.from(new Set(
    Object.values(SIGIL_TOKENS).map(t => t.category)
  )).sort()

  const layers = ['primitive', 'semantic', 'component'] as const

  return (
    <div className="dide-tab-content">
      <div className="token-browser-controls">
        <select value={view} onChange={e => setView(e.target.value as any)}>
          <option value="category">Browse by Category</option>
          <option value="layer">Browse by Layer</option>
        </select>
      </div>

      {view === 'category' ? (
        <>
          <select 
            value={selectedCategory} 
            onChange={e => setSelectedCategory(e.target.value)}
          >
            {categories.map(cat => (
              <option key={cat} value={cat}>{cat}</option>
            ))}
          </select>

          <div className="token-grid">
            {Object.entries(getTokensByCategory(selectedCategory)).map(([name, token]) => (
              <div key={name} className="token-card">
                <div className="token-name">{name}</div>
                <div className="token-value">{token.value}</div>
                {token.description && (
                  <div className="token-description">{token.description}</div>
                )}
                {token.type === 'color' && (
                  <div 
                    className="token-swatch"
                    style={{ backgroundColor: token.value }}
                  />
                )}
              </div>
            ))}
          </div>
        </>
      ) : (
        <>
          {layers.map(layer => (
            <div key={layer} className="layer-section">
              <h5>{layer.charAt(0).toUpperCase() + layer.slice(1)} Layer</h5>
              
              <div className="token-list">
                {Object.entries(getTokensByLayer(layer)).slice(0, 10).map(([name, token]) => (
                  <div key={name} className="token-item">
                    <span className="token-name">{name}</span>
                    <span className="token-value">{token.value}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </>
      )}
    </div>
  )
}

// Add to tab selector:
<button 
  className={tab === 'tokens' ? 'active' : ''}
  onClick={() => setTab('tokens')}
>
  <Palette size={16} /> Tokens
</button>

// CSS:
.token-browser-controls {
  padding: var(--dide-space-4);
  border-bottom: 1px solid var(--dide-cream-border);
}

.token-browser-controls select {
  width: 100%;
  padding: var(--dide-space-2) var(--dide-space-3);
  background: var(--dide-cream-surface);
  border: 1px solid var(--dide-cream-border);
  border-radius: var(--dide-radius);
  color: var(--dide-cream-text);
  font-size: 13px;
}

.token-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: var(--dide-space-2);
  padding: var(--dide-space-4);
}

.token-card {
  padding: var(--dide-space-3);
  background: var(--dide-cream-surface);
  border: 1px solid var(--dide-cream-border);
  border-radius: var(--dide-radius-sm);
}

.token-name {
  font-size: 11px;
  font-weight: 600;
  font-family: var(--dide-mono);
  color: var(--dide-cream-text);
  word-break: break-all;
}

.token-value {
  font-size: 11px;
  color: var(--dide-cream-text-secondary);
  margin-top: 4px;
  font-family: var(--dide-mono);
}

.token-description {
  font-size: 10px;
  color: var(--dide-cream-text-tertiary);
  margin-top: 4px;
  font-style: italic;
}

.token-swatch {
  width: 100%;
  height: 24px;
  border-radius: var(--dide-radius-sm);
  margin-top: var(--dide-space-2);
  border: 1px solid var(--dide-cream-border);
}
```

---

## Step 7: Wire It All Together

Update `src/overlay/entry.tsx` to pass the new evaluator to the panel:

```typescript
// Pass token system to panel
<DesignIDEPanel 
  client={client} 
  tokens={SIGIL_TOKENS}
  evaluator={designSystemEvaluator}
/>

// Update DesignIDEPanel.tsx signature:
interface DesignIDEPanelProps {
  client: OverlayClient
  tokens: typeof SIGIL_TOKENS
  evaluator: DesignSystemEvaluator
}
```

---

## Testing the Integration

1. **Start the daemon:**
   ```bash
   cd /private/tmp/claude-501/-Users-kevinliu/52fea894-74b6-456f-95d8-39913a7e0a34/scratchpad/design-ide
   npm run build
   npm run dev
   ```

2. **Open Design IDE on a test page:**
   ```bash
   npx design-ide --port 9876
   ```

3. **Select an element with:**
   - Hardcoded color (`#FF5733`) → Should show error about banHardcodedColors
   - Arbitrary spacing (`13px`) → Should suggest `space.3` (12px)
   - Viewport font (`5vw`) → Should error about viewport scaling
   - Pure black (`#000000`) → Should warn about no-pure-black

4. **Check token coverage:**
   - Should show individual scores for colors, spacing, radius, etc.
   - Overall score should reflect how many Sigil tokens are being used

5. **Component suggestions:**
   - Button → Radix UI → shadcn/ui → Blocks.so
   - Chart → Evil Charts → Dashboard Blocks
   - AI interface → Cult UI → Crafter Elements

---

## Next Steps

Once integrated, the Design IDE becomes a **design system enforcer**:

- ✅ Real token validation (not generic)
- ✅ Taste enforcement (anti-slop rules)
- ✅ Wiki-sourced component routing
- ✅ Token coverage scoring
- ✅ Design rule references

Then add:
- Token browser tab (visual exploration)
- Edit-and-resend workflow
- Export violations as diff
- Sync with DESIGN.md files
- Design doctor integration

---

**Ready to integrate?** All the v2 code is production-ready. Start with Steps 1-3 for basic wire-up, then add 4-6 for full features.
