import { useState } from 'react';

/**
 * Lightweight, genuinely interactive mini-preview rendered inside marketplace cards.
 * Keeps card grids crisp and accessible without exhausting browser WebGL contexts.
 */
export function AssetPreviewThumb({ asset }) {
  const [toggleOn, setToggleOn] = useState(false);
  const [tabIdx, setTabIdx] = useState(0);
  const [typedText, setTypedText] = useState('');
  const [pressed3d, setPressed3d] = useState(false);
  const [moodIdx, setMoodIdx] = useState(1);
  const [heartPop, setHeartPop] = useState(false);
  const [playerOn, setPlayerOn] = useState(false);

  switch (asset.previewKind) {
    case 'module-3d-nav':
      return (
        <div className="thumb-stage">
          <div className="thumb-pill-nav" role="group" aria-label={`${asset.name} interactive mini preview`}>
            <button
              type="button"
              className={`thumb-3d-btn ${pressed3d ? 'is-pressed' : ''}`}
              onClick={(e) => {
                e.stopPropagation();
                setPressed3d((p) => !p);
              }}
            >
              <span aria-hidden="true">{asset.emoji}</span>
              <span>{pressed3d ? 'Boing! ✦' : '3D Nav'}</span>
            </button>
            <span className="thumb-nav-dot" aria-hidden="true">Explore</span>
            <span className="thumb-nav-dot" aria-hidden="true">VFX</span>
          </div>
        </div>
      );

    case 'module-typing':
      return (
        <div className="thumb-stage thumb-stage--col">
          <div className={`thumb-buddy-perch ${typedText ? 'is-active' : ''}`} aria-hidden="true">
            {asset.emoji} {typedText ? '✦' : '💤'}
          </div>
          <input
            type="text"
            className="thumb-mini-input"
            value={typedText}
            placeholder="Type to wake..."
            aria-label={`Test typing with ${asset.name}`}
            onClick={(e) => e.stopPropagation()}
            onChange={(e) => setTypedText(e.target.value)}
          />
        </div>
      );

    case 'module-hover':
      return (
        <div className="thumb-stage">
          <div className="thumb-critter-row">
            {['🐱', '🐶', '🐰', '🐻', '🦊', '🐸'].map((c, idx) => (
              <span key={c} className="thumb-critter-bead" style={{ animationDelay: `${idx * 80}ms` }}>
                {c}
              </span>
            ))}
          </div>
        </div>
      );

    case 'module-text-fx':
      return (
        <div className="thumb-stage thumb-stage--col">
          <div className="thumb-fx-sparks" aria-hidden="true">
            {typedText ? '✦ 🫧 ✨ ✿' : '🫧 ✦ 🫧'}
          </div>
          <input
            type="text"
            className="thumb-mini-input thumb-mini-input--fx"
            value={typedText}
            placeholder="Type for sparks..."
            aria-label={`Test ${asset.name}`}
            onClick={(e) => e.stopPropagation()}
            onChange={(e) => setTypedText(e.target.value)}
          />
        </div>
      );

    case 'module-toggle':
    case 'toggle':
      return (
        <div className="thumb-stage">
          <button
            type="button"
            role="switch"
            aria-checked={toggleOn}
            aria-label={`Toggle ${asset.name} preview`}
            className={`thumb-daynight ${toggleOn ? 'is-night' : ''}`}
            onClick={(e) => {
              e.stopPropagation();
              setToggleOn((prev) => !prev);
            }}
          >
            <span className="thumb-dn-sky" aria-hidden="true">
              {toggleOn ? '🌙 ✦' : '☀️ ☁️'}
            </span>
            <span className="thumb-dn-knob" aria-hidden="true">
              {asset.emoji}
            </span>
          </button>
        </div>
      );

    case 'module-3d-diorama':
      return (
        <div className="thumb-stage">
          <div className="thumb-diorama-chip">
            <span style={{ fontSize: '1.6rem' }} aria-hidden="true">
              🐸🏪
            </span>
            <span>3D Puddle Store</span>
          </div>
        </div>
      );

    case 'module-ui-kit':
      return (
        <div className="thumb-stage">
          <div className="thumb-uikit-card" aria-label={`${asset.name} UI kit preview`}>
            <div className="thumb-uikit-top">
              <span className="thumb-uikit-dot" />
              <span className="thumb-uikit-dot" />
              <span className="thumb-uikit-dot" />
              <span className="thumb-uikit-tag">UI KIT</span>
            </div>
            <div className="thumb-uikit-body">
              <span className="thumb-uikit-pill">Buttons</span>
              <span className="thumb-uikit-pill thumb-uikit-pill--accent">VFX</span>
              <span className="thumb-uikit-pill">Docs</span>
            </div>
          </div>
        </div>
      );

    case 'frog':
      return (
        <button type="button" className="mini-push-btn mini-push-btn--sage" onClick={(e) => e.stopPropagation()}>
          Hello, friend! ✿
        </button>
      );
    case 'jelly':
      return (
        <button type="button" className="mini-push-btn mini-push-btn--peach" onClick={(e) => e.stopPropagation()}>
          So squishy ♡
        </button>
      );
    case 'wood':
      return (
        <button type="button" className="mini-push-btn mini-push-btn--wood" onClick={(e) => e.stopPropagation()}>
          Open the shop →
        </button>
      );
    case 'mush':
      return (
        <button type="button" className="mini-push-btn mini-push-btn--mush" onClick={(e) => e.stopPropagation()}>
          🍄 Pick a mushroom
        </button>
      );
    case 'avatar':
      return (
        <button type="button" className="mini-btn mini-btn--butter" onClick={(e) => e.stopPropagation()}>
          🦊 Fox says hi ↗
        </button>
      );
    case 'book':
      return (
        <div className="mini-storybook">
          <span className="mini-story-tag">STORY</span>
          <strong>The pond at noon</strong>
          <small>A tiny tale by Froggy</small>
        </div>
      );
    case 'profile':
      return (
        <div className="mini-ui-card">
          <span className="mini-avatar" style={{ display: 'grid', placeItems: 'center', fontSize: '0.85rem' }}>
            🐸
          </span>
          <div className="mini-lines">
            <strong style={{ fontSize: '0.78rem' }}>Reader Frog</strong>
            <small style={{ fontSize: '0.66rem', color: '#6e5c4a' }}>Collector of stories</small>
          </div>
        </div>
      );
    case 'input':
      return (
        <input
          type="search"
          className="thumb-mini-input"
          placeholder="Search for something..."
          aria-label="Search field preview"
          onClick={(e) => e.stopPropagation()}
        />
      );
    case 'checkbox':
      return (
        <label className="thumb-check-label" onClick={(e) => e.stopPropagation()}>
          <input type="checkbox" defaultChecked />
          <span>Water the plants</span>
        </label>
      );
    case 'form':
      return (
        <div className="mini-ui-card" style={{ flexDirection: 'column', alignItems: 'stretch', gap: '4px' }}>
          <span style={{ fontSize: '0.7rem', fontWeight: 800 }}>📝 Cozy Note</span>
          <span className="mini-lines">
            <span />
            <span className="short" />
          </span>
        </div>
      );
    case 'mood':
      return (
        <div className="thumb-mood-row">
          {['🙂', '😊', '🥹', '😴'].map((m, i) => (
            <button
              key={m}
              type="button"
              className={`thumb-mood-btn ${moodIdx === i ? 'is-selected' : ''}`}
              onClick={(e) => {
                e.stopPropagation();
                setMoodIdx(i);
              }}
            >
              {m}
            </button>
          ))}
        </div>
      );
    case 'loader':
      return (
        <div className="thumb-loader">
          <span className="animate-float" style={{ fontSize: '1.75rem' }}>
            🐸
          </span>
          <span className="thumb-loader-dots">···</span>
        </div>
      );
    case 'tooltip':
      return (
        <div className="thumb-tooltip-wrap">
          <span className="thumb-tooltip-bubble">you got this!</span>
          <span className="mini-btn mini-btn--butter">Hover hint</span>
        </div>
      );
    case 'petals':
    case 'background':
      return (
        <div className="preview-stage preview-stage--pattern" style={{ marginTop: 0 }}>
          <div className="swatch-tile swatch-tile--gingham" />
          <div className="swatch-tile swatch-tile--dots" />
        </div>
      );
    case 'tabs':
      return (
        <div className="thumb-tabs-row">
          {['Home', 'Garden', 'Notes'].map((lbl, idx) => (
            <button
              key={lbl}
              type="button"
              className={tabIdx === idx ? 'is-active' : ''}
              onClick={(e) => {
                e.stopPropagation();
                setTabIdx(idx);
              }}
            >
              {lbl}
            </button>
          ))}
        </div>
      );
    case 'toast':
      return <div className="thumb-toast-chip">✿ Saved to your shelf!</div>;
    case 'empty':
      return (
        <div style={{ textAlign: 'center', fontSize: '0.76rem', fontWeight: 700 }}>
          <div style={{ fontSize: '1.5rem' }}>🐼💤</div>
          <span>Nothing here yet</span>
        </div>
      );
    case 'effect':
      return <span className="sparkle-chip">✦ Hover Sheen</span>;
    case 'heart':
      return (
        <button
          type="button"
          className={`mini-btn mini-btn--butter ${heartPop ? 'animate-pop' : ''}`}
          onClick={(e) => {
            e.stopPropagation();
            setHeartPop((p) => !p);
          }}
        >
          💗 Save piece
        </button>
      );
    case 'pomodoro':
      return (
        <div className="mini-widget-box">
          <span className="mini-widget-temp">⏱️ 25:00</span>
          <span className="mini-widget-time">Little Pomodoro</span>
        </div>
      );
    case 'weather':
      return (
        <div className="mini-widget-box">
          <span className="mini-widget-temp">🌤️ 22° Sunny</span>
          <span className="mini-widget-time">Demo • Sample Data</span>
        </div>
      );
    case 'music':
      return (
        <div className="mini-ui-card">
          <span style={{ fontSize: '1.2rem' }}>🎧</span>
          <div className="mini-lines">
            <strong style={{ fontSize: '0.72rem' }}>Puddle Radio</strong>
            <small style={{ fontSize: '0.62rem' }}>{playerOn ? 'Playing demo' : 'Paused'}</small>
          </div>
          <button
            type="button"
            className="thumb-mini-play"
            onClick={(e) => {
              e.stopPropagation();
              setPlayerOn((p) => !p);
            }}
          >
            {playerOn ? 'Ⅱ' : '▶'}
          </button>
        </div>
      );
    case 'garden':
      return <div style={{ fontSize: '1.65rem' }}>🌱 🌿 🌼</div>;
    case 'tokens':
      return (
        <div className="palette-strip">
          <span style={{ background: '#FFE66D' }}>AA</span>
          <span style={{ background: '#9EE37D' }}>AA</span>
          <span style={{ background: '#FFB6C1' }}>AA</span>
          <span style={{ background: '#AEE5FF' }}>AA</span>
        </div>
      );
    case 'divider':
      return <div style={{ fontWeight: 800, color: '#79563e', letterSpacing: '0.25em' }}>—— ✿ ——</div>;
    case 'illustration':
      return (
        <div className="preview-stage preview-stage--sticker" style={{ marginTop: 0 }}>
          <span className="mini-sticker">NEW DROP ✦</span>
          <span className="mini-sticker mini-sticker--alt">HANDMADE ♡</span>
        </div>
      );
    default:
      return <span style={{ fontSize: '2rem' }}>{asset.emoji || '✿'}</span>;
  }
}
