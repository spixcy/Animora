import { useRef, useState } from 'react';
import { FroggyDiorama } from './FroggyDiorama';

const FROG_STATES = {
  overview: {
    label: 'Pond Overview',
    detail: 'Both frogs are busy at the Puddle Store — click Watch the Frogs to zoom in.',
    emoji: '🐸',
  },
  reader: {
    label: 'Reader Frog',
    detail: 'Holding a storybook, turning pages, and bouncing gently by the pond.',
    emoji: '📖',
  },
  shopkeeper: {
    label: 'Shopkeeper Frog',
    detail: 'Tidying shelves, waving hello, and tending the puddle shop.',
    emoji: '🏪',
  },
};

export function Hero({ onExploreLibrary, onOpenStudio }) {
  const dioramaRef = useRef(null);
  const [stageBgMode, setStageBgMode] = useState('hero');
  const [activeFrog, setActiveFrog] = useState('overview');

  const handleWatchFrogs = () => {
    const nextFrog = activeFrog === 'reader' ? 'shopkeeper' : 'reader';
    setActiveFrog(nextFrog);
    dioramaRef.current?.focusCamera(nextFrog);
  };

  const handleResetView = () => {
    setActiveFrog('overview');
    dioramaRef.current?.focusCamera('hero');
  };

  const frogInfo = FROG_STATES[activeFrog];

  return (
    <section id="top" className={`hero-section hero-section--${stageBgMode}`}>
      <div className="container hero-froggy-grid">
        {/* Left Hero Copy Column (42% ratio) */}
        <div className="hero-copy">
          <h1 className="froggy-hero-title">
            Froggy Puddle
            <span className="froggy-hero-title-accent">Store</span>
          </h1>

          <p className="froggy-hero-description">
            Step into Animora&apos;s floating rainy-day nook filled with warm lantern glow,
            cozy UI pieces, playful animations, widgets, and two busy little frogs.
          </p>

          <div className="froggy-cta-row">
            <button
              type="button"
              className="froggy-btn froggy-btn--primary"
              onClick={handleWatchFrogs}
              aria-label={`Watch the Frogs. Currently featured: ${frogInfo.label}. Click to switch frog.`}
            >
              <span>Watch the Frogs</span>
              <span className="froggy-btn-chip" aria-hidden="true">
                {activeFrog === 'reader' ? 'Reader' : activeFrog === 'shopkeeper' ? 'Shopkeeper' : '2 frogs'}
              </span>
            </button>

            <button
              type="button"
              className="froggy-btn froggy-btn--butter"
              onClick={onExploreLibrary}
            >
              Explore the Library →
            </button>

            <button
              type="button"
              className="froggy-btn froggy-btn--secondary"
              onClick={onOpenStudio}
            >
              Open Studio ↗
            </button>
          </div>

          <div className="froggy-watch-status" role="status" aria-live="polite">
            <span className="froggy-watch-emoji" aria-hidden="true">
              {frogInfo.emoji}
            </span>
            <span className="froggy-watch-text">
              <strong>{frogInfo.label}:</strong> {frogInfo.detail}
            </span>
            {activeFrog !== 'overview' && (
              <button
                type="button"
                className="froggy-watch-reset"
                onClick={handleResetView}
              >
                Wide view
              </button>
            )}
          </div>
        </div>

        {/* Right 3D Transparent Diorama Stage (58% ratio) */}
        <div className="hero-froggy-stage">
          <FroggyDiorama
            ref={dioramaRef}
            stageBgMode={stageBgMode}
            onStageBgModeChange={setStageBgMode}
          />
        </div>
      </div>
    </section>
  );
}
