import { useRef, useState } from 'react';
import { FroggyDiorama } from './FroggyDiorama';

export function Hero({ onJumpToAnimations }) {
  const dioramaRef = useRef(null);
  const [stageBgMode, setStageBgMode] = useState('hero');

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
              onClick={() => dioramaRef.current?.focusCamera('reader')}
            >
              Meet the Reader Frog
            </button>

            <button
              type="button"
              className="froggy-btn froggy-btn--secondary"
              onClick={() => dioramaRef.current?.focusCamera('shopkeeper')}
            >
              Watch Shopkeeper
            </button>

            <a
              href="#resources"
              className="froggy-btn froggy-btn--butter"
              onClick={onJumpToAnimations}
            >
              Explore Assets →
            </a>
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
