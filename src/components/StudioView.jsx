import { useEffect, useRef } from 'react';
import { mountStudioEngine } from '../lib/studioEngine';
import '../styles/studio.css';

export function StudioView({ initialTarget, onClearInitialTarget, onBackToExplore, onToast }) {
  const rootRef = useRef(null);
  const engineRef = useRef(null);

  useEffect(() => {
    const el = rootRef.current;
    if (!el) return undefined;
    const engine = mountStudioEngine(el, { onToast });
    engineRef.current = engine;
    return () => {
      engineRef.current = null;
      engine.destroy();
    };
  }, [onToast]);

  useEffect(() => {
    if (initialTarget && Array.isArray(initialTarget) && engineRef.current) {
      engineRef.current.openComponent(initialTarget[0], initialTarget[1]);
      onClearInitialTarget?.();
    }
  }, [initialTarget, onClearInitialTarget]);

  return (
    <section id="page-studio" ref={rootRef} aria-label="Animora Visual Component Studio">
      <div className="st-wrap">
        <div className="st-top">
          <div className="st-top-left">
            <button type="button" className="st-soft-btn" onClick={onBackToExplore}>
              ← Back to Marketplace
            </button>
            <span className="st-brand-pill">
              <span className="st-brand-mark" aria-hidden="true">
                <svg viewBox="0 0 50 50">
                  <ellipse cx="25" cy="29" rx="17" ry="14" fill="#f0f2c9" />
                  <circle cx="15" cy="15" r="8" fill="#f0f2c9" stroke="#527b47" strokeWidth="2" />
                  <circle cx="35" cy="15" r="8" fill="#f0f2c9" stroke="#527b47" strokeWidth="2" />
                  <circle cx="15" cy="15" r="3" fill="#493021" />
                  <circle cx="35" cy="15" r="3" fill="#493021" />
                  <path d="M19 31q6 7 12 0" fill="none" stroke="#527b47" strokeWidth="2.5" strokeLinecap="round" />
                </svg>
              </span>
              <span>
                <span className="st-brand-name">animora studio</span>
                <span className="st-brand-sub">a little workshop for building beautiful interfaces</span>
              </span>
            </span>
          </div>

          <div className="st-themes" role="group" aria-label="Studio colour theme">
            <span>Look</span>
            <button type="button" data-ui-theme="" aria-pressed="true" title="Cream" aria-label="Cream theme" style={{ '--a': '#fff5dd', '--b': '#487d4e' }} />
            <button type="button" data-ui-theme="pond" aria-pressed="false" title="Pond night" aria-label="Pond night theme" style={{ '--a': '#1b2620', '--b': '#8fd19a' }} />
            <button type="button" data-ui-theme="blossom" aria-pressed="false" title="Blossom" aria-label="Blossom theme" style={{ '--a': '#fff2f4', '--b': '#a1456f' }} />
            <button type="button" data-ui-theme="sky" aria-pressed="false" title="Sky" aria-label="Sky theme" style={{ '--a': '#eef6fa', '--b': '#2f6f95' }} />
            <button type="button" data-ui-theme="lavender" aria-pressed="false" title="Lavender" aria-label="Lavender theme" style={{ '--a': '#f6f1fb', '--b': '#6a4fa3' }} />
            <button type="button" data-ui-theme="sunset" aria-pressed="false" title="Sunset" aria-label="Sunset theme" style={{ '--a': '#fff0e4', '--b': '#b4532f' }} />
            <button type="button" data-ui-theme="moon" aria-pressed="false" title="Moonlit" aria-label="Moonlit theme" style={{ '--a': '#1d1a2b', '--b': '#b9a4ff' }} />
          </div>
        </div>

        <div id="stPicker">
          <div className="st-head">
            <span className="st-eyebrow">Step 01 · Choose your canvas</span>
            <h1 className="st-title">What are you making?</h1>
            <p className="st-sub">Pick a component to start creating. You can change your choice any time.</p>
          </div>
          <div className="st-grid" id="stGrid" />
          <div className="st-lib">
            <h3>Or start from a template</h3>
            <div className="st-tpls" id="stTpl" />
          </div>
          <div className="st-tech">
            <span className="st-sel">
              Selected: <b id="stPickName">Button</b>
            </span>
            <div className="st-seg" role="group" aria-label="Export technology">
              <button type="button" data-st-tech="css" aria-pressed="true">
                CSS
              </button>
              <button type="button" data-st-tech="tailwind" aria-pressed="false">
                Tailwind CSS
              </button>
            </div>
            <button type="button" className="st-primary-btn" data-st-go="">
              Continue ↗
            </button>
          </div>
        </div>

        <div id="stEditor" hidden>
          <div className="st-head">
            <span className="st-eyebrow">Step 02 · Make it yours</span>
            <h2 className="st-title" id="stH2">
              Make it yours
            </h2>
            <p className="st-sub">
              Change the settings on the right and watch the preview update. Your code is waiting at the bottom.
            </p>
          </div>

          <div className="st-bar">
            <button type="button" className="st-soft-btn" data-st-change="">
              ⊞ Change type
            </button>
            <span className="st-pill" id="stName" />
            <span className="st-sp" />
            <button type="button" className="st-outline-btn" data-st-undo="" title="Undo (Ctrl+Z)">
              ↶ Undo
            </button>
            <button type="button" className="st-outline-btn" data-st-redo="" title="Redo (Ctrl+Y)">
              ↷ Redo
            </button>
            <button type="button" className="st-soft-btn" data-st-surprise="">
              ✨ Surprise me
            </button>
            <button type="button" className="st-soft-btn" data-st-save="">
              💾 Save
            </button>
            <button type="button" className="st-soft-btn" data-st-share="">
              🔗 Share link
            </button>
            <button type="button" className="st-soft-btn" data-st-dl="">
              ⬇ Download
            </button>
            <button type="button" className="st-soft-btn" data-st-zip="">
              🗜 Zip
            </button>
            <button type="button" className="st-soft-btn" data-st-json="">
              {'{ }'} Copy JSON
            </button>
            <button type="button" className="st-soft-btn" data-st-import="">
              ⤒ Import
            </button>
          </div>

          <div className="st-layout">
            <section className="st-surface st-prev" aria-label="Live preview">
              <div className="st-prev-top">
                <span id="stTitle">LIVE PREVIEW</span>
                <span className="st-pill" id="stCat" />
              </div>

              <div className="st-tools">
                <div className="st-seg" role="group" aria-label="Preview device">
                  <button type="button" data-st-dev="desktop" aria-pressed="true">
                    🖥 Desktop
                  </button>
                  <button type="button" data-st-dev="tablet" aria-pressed="false">
                    ▭ Tablet
                  </button>
                  <button type="button" data-st-dev="mobile" aria-pressed="false">
                    📱 Mobile
                  </button>
                </div>
                <label className="st-zoom">
                  Zoom <input type="range" id="stZoom" min="50" max="200" step="25" defaultValue="100" />
                  <output id="stZoomO">100%</output>
                </label>
                <label className="st-zoom">
                  Canvas <input type="color" id="stBgC" defaultValue="#fffbef" aria-label="Custom canvas colour" />
                </label>
                <label className="st-zoom">
                  State{' '}
                  <select id="stState" defaultValue="">
                    <option value="">Normal</option>
                    <option value="hover">Hover</option>
                    <option value="active">Active</option>
                    <option value="focus">Focus</option>
                    <option value="dis">Disabled</option>
                    <option value="checked">Checked</option>
                  </select>
                </label>
                <label className="st-zoom">
                  Theme{' '}
                  <select id="stTheme" defaultValue="">
                    <option value="">Choose…</option>
                    <option value="meadow">Meadow</option>
                    <option value="sunset">Sunset</option>
                    <option value="pond">Pond</option>
                    <option value="night">Lavender Night</option>
                  </select>
                </label>
              </div>

              <div className="st-canvas" id="stCanvas" data-bg="cream" data-dev="desktop" aria-live="off" />
              <div className="st-a11y" id="stA11y" role="status" />

              <div className="st-prev-foot">
                <div className="st-bgs" role="group" aria-label="Preview background">
                  <button type="button" data-st-bg="cream" aria-pressed="true" aria-label="Cream" style={{ background: '#fffbef' }} />
                  <button type="button" data-st-bg="mint" aria-pressed="false" aria-label="Mint" style={{ background: '#e5edda' }} />
                  <button type="button" data-st-bg="peach" aria-pressed="false" aria-label="Peach" style={{ background: '#f7e6dd' }} />
                  <button type="button" data-st-bg="white" aria-pressed="false" aria-label="White" style={{ background: '#ffffff' }} />
                  <button
                    type="button"
                    data-st-bg="paper"
                    aria-pressed="false"
                    aria-label="Grid paper"
                    style={{ background: 'repeating-linear-gradient(0deg,#fffbef 0 5px,#e9dcc0 5px 6px)' }}
                  />
                </div>
                <span id="stHint" style={{ fontWeight: 700, letterSpacing: 0 }} />
                <button type="button" className="st-outline-btn" data-st-rprev="">
                  ↻ Reset preview
                </button>
              </div>
            </section>

            <aside className="st-surface st-ctl" aria-label="Customization settings">
              <div className="st-ctl-head">
                <h3>Your little settings</h3>
                <button type="button" className="st-tiny-btn" data-st-reset="">
                  Reset to defaults
                </button>
              </div>
              <div id="stPresets" />
              <div id="stControls" />
            </aside>
          </div>

          <section className="st-surface st-code" aria-label="Generated code">
            <div className="st-code-head">
              <h3>Your code, ready to use</h3>
              <div className="st-seg" role="group" aria-label="Export technology">
                <button type="button" data-st-tech="css" aria-pressed="true">
                  CSS
                </button>
                <button type="button" data-st-tech="tailwind" aria-pressed="false">
                  Tailwind CSS
                </button>
              </div>
            </div>

            <div className="st-tabs" role="group" aria-label="Code language">
              <button type="button" data-st-tab="html" aria-pressed="true">
                HTML
              </button>
              <button type="button" data-st-tab="css" aria-pressed="false">
                CSS
              </button>
              <button type="button" data-st-tab="js" aria-pressed="false">
                JavaScript
              </button>
            </div>

            <pre className="st-pre" tabIndex={0}>
              <code id="stCode" />
            </pre>
            <p className="st-note" id="stNote" />
            <div className="st-copy">
              <button type="button" className="st-soft-btn" data-st-copy="html">
                Copy HTML
              </button>
              <button type="button" className="st-soft-btn" data-st-copy="css">
                Copy CSS
              </button>
              <button type="button" className="st-soft-btn" id="stCopyJs" data-st-copy="js">
                Copy JavaScript
              </button>
              <button type="button" className="st-primary-btn" data-st-copy="all">
                Copy complete component ↗
              </button>
            </div>
          </section>
        </div>

        <section className="st-surface st-saved" id="stSaved" aria-label="My creations" />
      </div>
    </section>
  );
}
