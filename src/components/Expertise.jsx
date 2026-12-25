import { useEffect, useRef, useState } from 'react'
import {
  apiLayers,
  expertise,
  skillGroups,
} from '../data/portfolioData.js'
import { prefersReducedMotion } from '../lib/motion.js'
import SectionHeading from './SectionHeading.jsx'
import Shell from './Shell.jsx'

const UI_LAB_CONFIG = {
  defaultState: {
    radius: 16,
    accent: '#9ad7ff',
    spacing: 'default',
    buttonState: 'default',
    viewport: 'desktop',
  },
  swatches: [
    { name: 'Sky', value: '#9ad7ff', ink: '#07080b' },
    { name: 'Violet', value: '#c4b5fd', ink: '#07080b' },
    { name: 'Paper', value: '#f4f1ea', ink: '#07080b' },
    { name: 'Muted', value: '#a9a9b2', ink: '#07080b' },
    { name: 'Azure', value: '#24769f', ink: '#f4f1ea' },
  ],
  spacing: {
    compact: { label: 'Compact', value: 12 },
    default: { label: 'Default', value: 20 },
    roomy: { label: 'Roomy', value: 28 },
  },
  breakpoints: { mobile: 360, tablet: 768, cardRow: 500 },
  viewportLabels: { mobile: 'Mobile', tablet: 'Tablet', desktop: 'Desktop' },
  card: {
    title: 'Designed with intent',
    text: 'A responsive interface, crafted for people.',
    button: 'Explore component',
  },
}

function generateUiCss(state) {
  const accent = UI_LAB_CONFIG.swatches.find((swatch) => swatch.value === state.accent)
  const surface = state.theme === 'dark' ? '#12141a' : '#fffdfa'
  const text = state.theme === 'dark' ? '#f4f1ea' : '#17181d'
  const bodyText = state.theme === 'dark' ? '#a9a9b2' : '#5c616d'
  const frameWidth = state.viewport === 'desktop'
    ? '100%'
    : `${UI_LAB_CONFIG.breakpoints[state.viewport]}px`
  const spacing = UI_LAB_CONFIG.spacing[state.spacing].value
  // Keep the gap proportional to padding while preserving room for compact settings.
  const cardGap = Math.max(8, Math.round(spacing * 0.65))
  const stateRule = {
    default: '/* Button state: default */',
    hover: '.ui-lab-preview-card[data-state="hover"] .ui-lab-button { transform: translateY(-2px); filter: brightness(1.08); }',
    focus: '.ui-lab-preview-card[data-state="focus"] .ui-lab-button { outline: 2px solid var(--accent); outline-offset: 3px; box-shadow: 0 0 0 6px var(--surface), 0 0 0 8px var(--text); }',
    disabled: '.ui-lab-preview-card[data-state="disabled"] .ui-lab-button { opacity: 0.48; cursor: not-allowed; }',
  }[state.buttonState]

  return `.ui-lab-preview-frame {
  width: ${frameWidth};
}
.ui-lab-preview-card {
  --radius: ${state.radius}px;
  --accent: ${state.accent};
  --pad: ${spacing}px;
  --surface: ${surface};
  --text: ${text};
  --body-text: ${bodyText};
  border-radius: var(--radius);
  padding: var(--pad);
  background: var(--surface);
  color: var(--text);
  display: grid;
  grid-template-columns: 1fr;
  gap: ${cardGap}px;
}
.ui-lab-preview-art {
  min-height: 72px;
  border-radius: calc(var(--radius) * 0.65);
  background: linear-gradient(135deg, var(--accent), transparent);
}
.ui-lab-button {
  border-radius: calc(var(--radius) / 2);
  padding: 10px 14px;
  background: var(--accent);
  color: ${accent?.ink || '#07080b'};
  transition: transform 180ms ease, filter 180ms ease, outline-color 180ms ease;
}
.ui-lab-button:hover { transform: translateY(-2px); filter: brightness(1.08); }
.ui-lab-button:focus-visible { outline: 2px solid var(--accent); outline-offset: 3px; box-shadow: 0 0 0 6px var(--surface), 0 0 0 8px var(--text); }
.ui-lab-button:disabled { opacity: 0.48; cursor: not-allowed; }
${stateRule}
${state.viewport === 'desktop'
    ? '.ui-lab-preview-frame[data-viewport="desktop"] .ui-lab-preview-card { grid-template-columns: 56px minmax(0, 1fr); align-items: center; } .ui-lab-preview-frame[data-viewport="desktop"] .ui-lab-preview-art { min-height: 56px; }'
    : ''}
@container ui-lab-frame (min-width: ${UI_LAB_CONFIG.breakpoints.cardRow}px) {
  .ui-lab-preview-card { grid-template-columns: 72px minmax(0, 1fr); align-items: center; }
  .ui-lab-preview-art { min-height: 72px; }
}`
}

function highlightCssLine(line) {
  if (/^\s*(\.|@)/.test(line) || /^\s*\}/.test(line)) {
    return <span className="ui-code-selector">{line}</span>
  }
  const match = line.match(/^(\s*)(--[\w-]+|[\w-]+)(\s*:\s*)(.*)$/)
  if (!match) return <span className="ui-code-punctuation">{line}</span>

  const [, indent, property, separator, value] = match
  const tokens = value.split(/(#[\da-f]{3,8}\b|-?\d+(?:\.\d+)?(?:px|rem|%)?|var\(--[\w-]+\))/gi)

  return (
    <>
      <span className="ui-code-punctuation">{indent}</span>
      <span className="ui-code-property">{property}</span>
      <span className="ui-code-punctuation">{separator}</span>
      {tokens.map((token, index) => {
        if (!token) return null
        const numeric = /^#|^-?\d/.test(token)
        const variable = /^var\(/.test(token)
        return (
          <span key={`${index}-${token}`} className={numeric ? 'ui-code-number' : variable ? 'ui-code-variable' : 'ui-code-value'}>
            {token}
          </span>
        )
      })}
    </>
  )
}

function ApiLedDiagram() {
  const [active, setActive] = useState(0)

  return (
    <div className="border border-white/10 p-6 md:p-10" data-reveal>
      <div className="flex items-center justify-between gap-4">
        <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-mute">API-led connectivity</p>
        <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-faint">Flow</p>
      </div>
      <div className="relative mt-8">
        <div className="absolute bottom-10 left-[15px] top-3 w-px bg-white/15" aria-hidden="true" />
        <span className="packet-y" aria-hidden="true" />
        <ol className="space-y-3">
          {apiLayers.map((layer, index) => {
            const selected = active === index
            return (
              <li key={layer.name}>
                <button
                  type="button"
                  onMouseEnter={() => setActive(index)}
                  onFocus={() => setActive(index)}
                  className="relative flex w-full items-start gap-4 py-2 text-left"
                  aria-pressed={selected}
                >
                  <span
                    className={`relative z-10 grid h-8 w-8 shrink-0 place-items-center rounded-full border font-mono text-[10px] ${
                      selected
                        ? 'border-paper bg-paper text-ink'
                        : 'border-white/15 bg-ink text-mute'
                    }`}
                  >
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <span>
                    <span className="block text-lg tracking-tight text-paper">{layer.name}</span>
                    <span className={`mt-1 block text-sm leading-relaxed ${selected ? 'text-mute' : 'text-faint'}`}>
                      {layer.text}
                    </span>
                  </span>
                </button>
              </li>
            )
          })}
        </ol>
        <p className="relative mt-8 pl-12 font-mono text-[11px] uppercase tracking-[0.16em] text-mute">
          SAP · SaaS · Databases
        </p>
      </div>
    </div>
  )
}

function UiLab() {
  const [settings, setSettings] = useState(UI_LAB_CONFIG.defaultState)
  const [siteTheme, setSiteTheme] = useState(
    () => document.documentElement.dataset.theme === 'light' ? 'light' : 'dark',
  )
  const [frameWidth, setFrameWidth] = useState(0)
  const [copyStatus, setCopyStatus] = useState('')
  const [flashingLines, setFlashingLines] = useState([])
  const previewArea = useRef(null)
  const flashTimer = useRef(0)
  const copyTimer = useRef(0)
  const reducedMotion = prefersReducedMotion()
  const css = generateUiCss({ ...settings, theme: siteTheme })
  const lines = css.split('\n')
  const previousCss = useRef(css)

  useEffect(() => {
    const root = document.documentElement
    const syncTheme = () => setSiteTheme(root.dataset.theme === 'light' ? 'light' : 'dark')
    const observer = new MutationObserver(syncTheme)
    observer.observe(root, { attributes: true, attributeFilter: ['data-theme'] })
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    const node = previewArea.current
    if (!node) return undefined

    const measure = () => setFrameWidth(Math.round(node.clientWidth))
    measure()
    const observer = new ResizeObserver(measure)
    observer.observe(node)
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    const previous = previousCss.current
    if (previous !== css) {
      previousCss.current = css
      const previousLines = previous.split('\n')
      const changed = lines.reduce((indices, line, index) => {
        if (previousLines[index] !== line) indices.push(index)
        return indices
      }, [])

      window.clearTimeout(flashTimer.current)
      setFlashingLines(reducedMotion ? [] : changed)
      if (!reducedMotion && changed.length) {
        flashTimer.current = window.setTimeout(() => setFlashingLines([]), 900)
      }
    }
    return () => window.clearTimeout(flashTimer.current)
  }, [css, reducedMotion])

  useEffect(() => () => window.clearTimeout(copyTimer.current), [])

  const update = (key, value) => {
    setSettings((current) => ({ ...current, [key]: value }))
  }

  const copyCss = async () => {
    try {
      if (!navigator.clipboard?.writeText) throw new Error('Clipboard access is unavailable.')
      await navigator.clipboard.writeText(css)
      setCopyStatus('Copied')
    } catch (error) {
      console.error('Unable to copy the UI Lab CSS.', error)
      setCopyStatus('Copy unavailable')
    }
    window.clearTimeout(copyTimer.current)
    copyTimer.current = window.setTimeout(() => setCopyStatus(''), 1600)
  }

  const reset = () => {
    setSettings({ ...UI_LAB_CONFIG.defaultState })
    setCopyStatus('')
  }

  const viewportText = settings.viewport === 'desktop'
    ? `${frameWidth || 'Full width'}${frameWidth ? ' px' : ''}`
    : `${UI_LAB_CONFIG.breakpoints[settings.viewport]} px`

  return (
    <div className="ui-lab-panel border border-white/10" data-reveal>
      <style>{css}</style>
      <div className="flex items-center justify-between border-b border-white/10 px-5 py-3">
        <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-mute">UI Lab</p>
        <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-faint">Try it</p>
      </div>

      <div className="grid md:grid-cols-2">
        <section className="order-2 min-w-0 border-t border-white/10 p-4 md:order-1 md:border-r md:border-t-0 md:p-5" aria-label="Generated CSS">
          <div className="mb-3 flex items-center justify-between">
            <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-faint">Code</p>
            <span className="font-mono text-[9px] text-faint">CSS</span>
          </div>
          <pre className="ui-lab-code overflow-auto font-mono text-[10px] leading-[1.65] sm:text-[11px]" aria-label="Generated CSS code">
            <code>
              {lines.map((line, index) => (
                <span key={index} className={`ui-code-line ${flashingLines.includes(index) ? 'is-flashing' : ''}`}>
                  {highlightCssLine(line)}
                </span>
              ))}
            </code>
          </pre>
        </section>

        <section className="order-1 min-w-0 p-4 md:order-2 md:p-5" aria-label="Component preview">
          <div className="mb-3 flex items-center justify-between">
            <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-faint">Preview</p>
            <span className="font-mono text-[9px] text-faint">Local component</span>
          </div>
          <div ref={previewArea} className="ui-lab-preview-scroll">
            <div className="ui-lab-preview-frame" data-viewport={settings.viewport}>
              <div className="ui-lab-browser-bar">
                <span className="flex gap-1.5" aria-hidden="true">
                  <i /><i /><i />
                </span>
                <span className="font-mono text-[9px] text-faint">ui-lab.local</span>
                <span className="font-mono text-[9px] text-accent">{viewportText}</span>
              </div>
              <div className={`ui-lab-frame-content ${siteTheme}`} aria-live="off">
                <article className="ui-lab-preview-card" data-state={settings.buttonState}>
                  <div className="ui-lab-preview-art" aria-hidden="true">
                    <span />
                    <span />
                  </div>
                  <div className="min-w-0">
                    <p className="ui-lab-card-kicker font-mono text-[9px] uppercase tracking-[0.14em]">Component 01</p>
                    <h4 className="mt-1 text-sm font-semibold tracking-tight">{UI_LAB_CONFIG.card.title}</h4>
                    <p className="mt-1 text-[11px] leading-relaxed" style={{ color: 'var(--body-text)' }}>
                      {UI_LAB_CONFIG.card.text}
                    </p>
                    <button
                      type="button"
                      className="ui-lab-button mt-3 text-[10px] font-medium"
                      disabled={settings.buttonState === 'disabled'}
                    >
                      {UI_LAB_CONFIG.card.button}
                    </button>
                  </div>
                </article>
              </div>
            </div>
          </div>
        </section>
      </div>

      <div className="border-t border-white/10 p-4 md:p-5">
        <div className="grid gap-4 sm:grid-cols-2">
          <label className="block">
            <span className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.14em] text-mute">
              Border radius <output>{settings.radius}px</output>
            </span>
            <input
              type="range"
              min="0"
              max="32"
              step="1"
              value={settings.radius}
              onChange={(event) => update('radius', Number(event.target.value))}
              className="ui-lab-range mt-2 w-full"
              aria-label="Border radius"
            />
          </label>

          <fieldset>
            <legend className="font-mono text-[10px] uppercase tracking-[0.14em] text-mute">Accent color</legend>
            <div className="mt-2 flex items-center gap-2">
              {UI_LAB_CONFIG.swatches.map((swatch) => (
                <button
                  key={swatch.value}
                  type="button"
                  className={`ui-lab-swatch ${settings.accent === swatch.value ? 'is-selected' : ''}`}
                  style={{ '--swatch-color': swatch.value }}
                  aria-label={`${swatch.name} accent`}
                  aria-pressed={settings.accent === swatch.value}
                  title={swatch.name}
                  onClick={() => update('accent', swatch.value)}
                />
              ))}
            </div>
          </fieldset>

          <fieldset>
            <legend className="font-mono text-[10px] uppercase tracking-[0.14em] text-mute">Spacing</legend>
            <div className="ui-lab-segments two-up mt-2">
              {Object.entries(UI_LAB_CONFIG.spacing).map(([key, option]) => (
                <label key={key} className="ui-lab-segment">
                  <input
                    type="radio"
                    name="ui-lab-spacing"
                    value={key}
                    checked={settings.spacing === key}
                    onChange={() => update('spacing', key)}
                  />
                  <span>{option.label}</span>
                </label>
              ))}
            </div>
          </fieldset>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-mute">Website theme</p>
              <p className="mt-2 font-mono text-[10px] uppercase tracking-[0.14em] text-accent" role="status">
                {siteTheme} · synced
              </p>
            </div>
            <fieldset>
              <legend className="font-mono text-[10px] uppercase tracking-[0.14em] text-mute">Button state</legend>
              <div className="ui-lab-segments two-up mt-2">
                {['default', 'hover', 'focus', 'disabled'].map((buttonState) => (
                  <button
                    key={buttonState}
                    type="button"
                    className="ui-lab-segment-button"
                    aria-pressed={settings.buttonState === buttonState}
                    onClick={() => update('buttonState', buttonState)}
                  >
                    {buttonState}
                  </button>
                ))}
              </div>
            </fieldset>
          </div>
        </div>

        <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-3">
          <fieldset>
            <legend className="font-mono text-[10px] uppercase tracking-[0.14em] text-mute">Viewport</legend>
            <div className="mt-2 flex flex-wrap gap-1.5">
              {Object.keys(UI_LAB_CONFIG.viewportLabels).map((viewport) => (
                <button
                  key={viewport}
                  type="button"
                  className="ui-lab-viewport-button"
                  aria-pressed={settings.viewport === viewport}
                  onClick={() => update('viewport', viewport)}
                >
                  {UI_LAB_CONFIG.viewportLabels[viewport]}
                  {viewport !== 'desktop' ? ` · ${UI_LAB_CONFIG.breakpoints[viewport]}` : ''}
                </button>
              ))}
            </div>
          </fieldset>

          <div className="flex items-center gap-2">
            <span className="min-w-[5rem] text-right font-mono text-[9px] text-accent" role="status">{copyStatus}</span>
            <button type="button" className="ui-lab-action" onClick={reset}>Reset</button>
            <button type="button" className="ui-lab-action" onClick={copyCss}>Copy CSS</button>
          </div>
        </div>
      </div>
    </div>
  )
}

function HighlightList({ items }) {
  return (
    <ul className="mt-8 grid gap-x-8 gap-y-3 sm:grid-cols-2">
      {items.map((item, index) => (
        <li key={item} className="flex items-baseline gap-3 border-t border-white/10 pt-3 text-sm text-paper">
          <span className="font-mono text-[10px] text-accent">{String(index + 1).padStart(2, '0')}</span>
          {item}
        </li>
      ))}
    </ul>
  )
}

export default function Expertise() {
  return (
    <section id="expertise" aria-labelledby="expertise-title" className="scroll-mt-28 py-24 md:py-32 lg:py-40">
      <Shell>
        <SectionHeading id="expertise-title" index={expertise.index} kicker={expertise.kicker} title={expertise.title}>
          {expertise.intro}
        </SectionHeading>

        <div className="relative mt-20 grid items-center gap-12 lg:mt-28 lg:grid-cols-2 lg:gap-16">
          <p
            className="pointer-events-none absolute -top-16 left-0 font-serif text-[8rem] italic leading-none text-white/[0.04] md:text-[11rem]"
            aria-hidden="true"
          >
            {expertise.frontend.index}
          </p>
          <div className="relative" data-reveal>
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-accent">
              {expertise.frontend.index} / Interface
            </p>
            <h3 className="mt-4 text-3xl tracking-[-0.03em] text-paper md:text-4xl">
              {expertise.frontend.title}
            </h3>
            <div className="mt-6 space-y-4">
              {expertise.frontend.body.map((paragraph) => (
                <p key={paragraph} className="text-base leading-relaxed text-mute">
                  {paragraph}
                </p>
              ))}
            </div>
            <HighlightList items={expertise.frontend.highlights} />
          </div>
          <UiLab />
        </div>

        <div className="relative mt-24 grid items-center gap-12 lg:mt-32 lg:grid-cols-2 lg:gap-16">
          <div className="order-2 lg:order-1">
            <ApiLedDiagram />
          </div>
          <div className="relative order-1 lg:order-2" data-reveal>
            <p
              className="pointer-events-none absolute -top-14 right-0 font-serif text-[8rem] italic leading-none text-white/[0.04] md:text-[11rem]"
              aria-hidden="true"
            >
              {expertise.integration.index}
            </p>
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-accent">
              {expertise.integration.index} / Integration
            </p>
            <h3 className="mt-4 text-3xl tracking-[-0.03em] text-paper md:text-4xl">{expertise.integration.title}</h3>
            <div className="mt-6 space-y-4">
              {expertise.integration.body.map((paragraph) => (
                <p key={paragraph} className="text-base leading-relaxed text-mute">
                  {paragraph}
                </p>
              ))}
            </div>
            <HighlightList items={expertise.integration.highlights} />
          </div>
        </div>

        <div className="mt-24 border-t border-white/10 pt-12 md:mt-32" data-reveal>
          <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-mute">Toolkit</p>
          <div className="mt-10 grid gap-4 lg:grid-cols-12">
            {skillGroups.map((group, groupIndex) => (
              <div
                key={group.id}
                className={`border border-white/10 p-6 transition-transform duration-500 hover:-translate-y-1 md:p-8 ${
                  group.id === 'frontend' ? 'lg:col-span-6' : group.id === 'integration' ? 'lg:col-span-6' : 'lg:col-span-12'
                }`}
              >
                <div className="flex items-start justify-between">
                  <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-accent">
                    {String(groupIndex + 1).padStart(2, '0')}
                  </p>
                  {group.id === 'frontend' ? <span className="h-2 w-2 rounded-full bg-accent" /> : null}
                </div>
                <h3 className="mt-4 text-xl tracking-tight text-paper">{group.title}</h3>
                <ul className="mt-6 grid gap-px border-t border-white/10 sm:grid-cols-2">
                  {group.skills.map((skill) => (
                    <li key={skill} className="border-b border-white/10 py-3 pr-3 text-sm text-paper/90 transition-colors hover:text-accent">
                      {skill}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </Shell>
    </section>
  )
}
