import { GITHUB_REPO_SLUG, GITHUB_URLS } from '../lib/githubApi.js';

export function GitHubLogo({ size = 54 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 1.27a11 11 0 0 0-3.48 21.46c.55.1.75-.24.75-.53v-1.85c-3.06.66-3.7-1.47-3.7-1.47-.5-1.27-1.22-1.6-1.22-1.6-1-.68.08-.67.08-.67 1.1.08 1.68 1.13 1.68 1.13.98 1.68 2.57 1.2 3.2.92.1-.71.38-1.2.7-1.48-2.44-.28-5-1.22-5-5.43 0-1.2.43-2.18 1.13-2.95-.11-.28-.49-1.4.11-2.92 0 0 .92-.3 3.02 1.13a10.5 10.5 0 0 1 5.5 0c2.1-1.43 3.02-1.13 3.02-1.13.6 1.52.22 2.64.11 2.92.7.77 1.13 1.75 1.13 2.95 0 4.22-2.57 5.14-5.02 5.42.39.34.74 1.01.74 2.04v3.02c0 .29.2.63.76.53A11 11 0 0 0 12 1.27Z" />
    </svg>
  );
}

function SmallFrogGlyph({ size = 16 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 28 24" fill="none" aria-hidden="true">
      <circle cx="8" cy="7" r="4" fill="#9EE37D" stroke="#1A1A12" strokeWidth="2" />
      <circle cx="20" cy="7" r="4" fill="#9EE37D" stroke="#1A1A12" strokeWidth="2" />
      <ellipse cx="14" cy="14" rx="10" ry="7.5" fill="#9EE37D" stroke="#1A1A12" strokeWidth="2" />
      <circle cx="8.2" cy="7" r="1.4" fill="#1A1A12" />
      <circle cx="19.8" cy="7" r="1.4" fill="#1A1A12" />
      <path d="M11 14.5c1.5 1.6 4.5 1.6 6 0" stroke="#1A1A12" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  );
}

function LadybugSticker() {
  return (
    <svg width="36" height="36" viewBox="0 0 44 44" fill="none" aria-hidden="true" className="pond-sticker pond-sticker--ladybug">
      <circle cx="22" cy="23" r="16" fill="#FFFDF8" />
      <circle cx="22" cy="23" r="12" fill="#E34B4B" stroke="#1A1A12" strokeWidth="2.4" />
      <path d="M14 14C17 10 27 10 30 14H14Z" fill="#2B241E" stroke="#1A1A12" strokeWidth="2.2" />
      <path d="M22 14V35" stroke="#1A1A12" strokeWidth="2.2" />
      <circle cx="17" cy="21" r="2.1" fill="#1A1A12" />
      <circle cx="27" cy="21" r="2.1" fill="#1A1A12" />
      <circle cx="18" cy="28" r="1.9" fill="#1A1A12" />
      <circle cx="26" cy="28" r="1.9" fill="#1A1A12" />
      <path d="M18 10L15 6M26 10L29 6" stroke="#1A1A12" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

function WaterLilySticker() {
  return (
    <svg width="54" height="50" viewBox="0 0 64 58" fill="none" aria-hidden="true" className="pond-sticker pond-sticker--lily">
      <ellipse cx="32" cy="39" rx="26" ry="12" fill="#6FB35C" stroke="#1A1A12" strokeWidth="2.5" />
      <path d="M32 39L55 34" stroke="#1A1A12" strokeWidth="2.2" strokeLinecap="round" />
      <path d="M16 33C15 24 22 19 27 25C28 16 36 16 37 25C42 19 49 24 48 33C42 36 22 36 16 33Z" fill="#F8B4C6" stroke="#1A1A12" strokeWidth="2.4" strokeLinejoin="round" />
      <path d="M24 31C26 22 38 22 40 31Z" fill="#FAD2DF" stroke="#1A1A12" strokeWidth="2" strokeLinejoin="round" />
      <circle cx="32" cy="27" r="3" fill="#FFE66D" stroke="#1A1A12" strokeWidth="1.8" />
    </svg>
  );
}

function BigSnailSticker() {
  return (
    <svg width="62" height="52" viewBox="0 0 74 62" fill="none" aria-hidden="true" className="pond-sticker pond-sticker--snail">
      <path d="M10 47C10 42 18 40 30 41H56C63 41 66 35 62 30C59 27 55 31 53 36H14C11 36 10 43 10 47Z" fill="#EBD7B4" stroke="#1A1A12" strokeWidth="2.6" strokeLinejoin="round" />
      <circle cx="31" cy="29" r="16" fill="#C98F5B" stroke="#1A1A12" strokeWidth="2.6" />
      <path d="M31 29C31 23 37 22 39 27C41 33 34 38 28 36C21 34 20 24 26 19C32 14 42 17 44 25" stroke="#1A1A12" strokeWidth="2.3" strokeLinecap="round" />
      <path d="M58 29L60 21M63 31L67 24" stroke="#1A1A12" strokeWidth="2.2" strokeLinecap="round" />
      <circle cx="60" cy="20" r="2" fill="#1A1A12" />
      <circle cx="67" cy="23" r="2" fill="#1A1A12" />
    </svg>
  );
}

function MiniRimSnailSticker() {
  return (
    <svg width="36" height="36" viewBox="0 0 44 44" fill="none" aria-hidden="true" className="pond-sticker pond-sticker--rimsnail">
      <path d="M12 31C15 33 27 33 31 29C33 26 30 22 27 25L15 26C12 26 10 29 12 31Z" fill="#EBD7B4" stroke="#1A1A12" strokeWidth="2.2" />
      <circle cx="20" cy="20" r="9" fill="#D59B62" stroke="#1A1A12" strokeWidth="2.2" />
      <path d="M20 20C20 17 24 17 24 20C24 23 18 24 16 21" stroke="#1A1A12" strokeWidth="1.9" strokeLinecap="round" />
      <path d="M29 24L31 18M32 25L35 20" stroke="#1A1A12" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  );
}

function SittingFrogSticker() {
  return (
    <svg width="56" height="54" viewBox="0 0 68 64" fill="none" aria-hidden="true" className="pond-sticker pond-sticker--frog">
      <ellipse cx="34" cy="54" rx="22" ry="6" fill="#4E8550" opacity="0.45" />
      <circle cx="22" cy="18" r="7.5" fill="#9EE37D" stroke="#1A1A12" strokeWidth="2.5" />
      <circle cx="46" cy="18" r="7.5" fill="#9EE37D" stroke="#1A1A12" strokeWidth="2.5" />
      <ellipse cx="34" cy="36" rx="19" ry="16" fill="#9EE37D" stroke="#1A1A12" strokeWidth="2.5" />
      <ellipse cx="34" cy="40" rx="12" ry="9.5" fill="#F2F7DE" />
      <circle cx="22" cy="18" r="3.4" fill="#FFFDF8" />
      <circle cx="46" cy="18" r="3.4" fill="#FFFDF8" />
      <circle cx="22.5" cy="18" r="2" fill="#1A1A12" />
      <circle cx="45.5" cy="18" r="2" fill="#1A1A12" />
      <ellipse cx="19.5" cy="29" rx="3.2" ry="2" fill="#FFB6C1" />
      <ellipse cx="48.5" cy="29" rx="3.2" ry="2" fill="#FFB6C1" />
      <path d="M28 29C31 32 37 32 40 29" stroke="#1A1A12" strokeWidth="2.2" strokeLinecap="round" />
      <path d="M23 50C23 44 26 42 27 50M41 50C42 42 45 44 45 50" stroke="#1A1A12" strokeWidth="2.2" strokeLinecap="round" />
    </svg>
  );
}

function PondFloraCluster() {
  return (
    <svg width="56" height="68" viewBox="0 0 64 78" fill="none" aria-hidden="true" className="pond-sticker pond-sticker--flora">
      <path d="M26 70C25 50 28 34 36 18" stroke="#6FB35C" strokeWidth="3.5" strokeLinecap="round" />
      <path d="M26 52C17 48 14 40 20 37C24 41 26 47 26 52Z" fill="#8EC47A" stroke="#1A1A12" strokeWidth="2.2" />
      <path d="M28 45C37 42 42 35 37 31C32 34 29 40 28 45Z" fill="#8EC47A" stroke="#1A1A12" strokeWidth="2.2" />
      <path d="M36 18C32 10 39 5 44 12C49 5 55 10 51 18C47 22 40 22 36 18Z" fill="#C7B6FA" stroke="#1A1A12" strokeWidth="2.2" />
      <circle cx="43.5" cy="14" r="2.2" fill="#FFE66D" />
    </svg>
  );
}

function SproutDoodle({ className = '' }) {
  return (
    <svg width="24" height="22" viewBox="0 0 28 24" fill="none" aria-hidden="true" className={className}>
      <path d="M14 22V11" stroke="#8EC47A" strokeWidth="2.2" strokeLinecap="round" />
      <path d="M14 13C8 12 5 7 9 4C13 4 14 9 14 13Z" fill="#9EE37D" stroke="#1A1A12" strokeWidth="1.9" strokeLinejoin="round" />
      <path d="M14 12C15 7 20 4 23 7C23 11 19 13 14 12Z" fill="#9EE37D" stroke="#1A1A12" strokeWidth="1.9" strokeLinejoin="round" />
    </svg>
  );
}

export function CommunityPondCard({
  communityData,
  onContributeClick,
  contributeLabel = 'Contribute to Animora →',
  isStandaloneSection = true,
}) {
  const stats = communityData?.repoStats;
  const contribCount = communityData?.contributorCount;

  const statItems = [
    stats && typeof stats.stars === 'number' ? { label: 'Stars', value: stats.stars, icon: '★' } : null,
    stats && typeof stats.forks === 'number' ? { label: 'Forks', value: stats.forks, icon: '⑂' } : null,
    typeof contribCount === 'number'
      ? { label: 'Contributors', value: contribCount, icon: <SmallFrogGlyph size={16} /> }
      : null,
  ].filter(Boolean);

  const inner = (
    <div className="community-pond-card">
      <div className="community-pond-glow" aria-hidden="true" />
      <div className="community-pond-accent" aria-hidden="true" />
      <SproutDoodle className="pond-corner-sprout pond-corner-sprout--tl" />
      <SproutDoodle className="pond-corner-sprout pond-corner-sprout--tr" />

      <div className="community-pond-grid">
        <div className="community-pond-copy">
          <div className="community-pond-kicker-row">
            <span className="pond-brand-pill">✦ Animora Community</span>
            <a
              href={GITHUB_URLS.repo}
              target="_blank"
              rel="noopener noreferrer"
              className="pond-repo-pill"
              aria-label={`Open ${GITHUB_REPO_SLUG} on GitHub`}
            >
              <GitHubLogo size={15} />
              <span>{GITHUB_REPO_SLUG}</span>
              <span aria-hidden="true">↗</span>
            </a>
          </div>

          <div className="community-pond-title-wrap">
            <h2 className="community-pond-title">Grow Something Lovely With Us.</h2>
            <svg className="pond-title-arrow" width="38" height="28" viewBox="0 0 42 32" fill="none" aria-hidden="true">
              <path d="M36 4C26 4 21 13 24 19C26 23 32 20 29 15C26 11 15 16 8 24M8 24L9 17M8 24L15 24" stroke="#FFFDF8" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </div>

          <p className="community-pond-desc">
            The Animora Community Pond is where cozy UI components, playful animations, and tiny interactive critters come together. Star the repository, share your creations, or help polish the pond.
          </p>

          <div className="community-pond-actions">
            <a
              href={GITHUB_URLS.repo}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn--butter pond-action-btn"
            >
              <span>★ Star on GitHub</span>
            </a>

            <button
              type="button"
              className="btn btn--matcha pond-action-btn pond-sage-btn"
              onClick={onContributeClick}
            >
              {contributeLabel}
            </button>

            <a
              href={GITHUB_URLS.repo}
              target="_blank"
              rel="noopener noreferrer"
              className="pond-ghost-link"
            >
              <span>Browse Source ↗</span>
              <svg width="96" height="8" viewBox="0 0 100 8" fill="none" aria-hidden="true">
                <path d="M2 5C28 2 66 2 98 5" stroke="#D5F4C4" strokeWidth="2" strokeLinecap="round" />
              </svg>
            </a>
          </div>

          {statItems.length > 0 && (
            <div className="community-stats-row" aria-label="Live GitHub repository statistics">
              {statItems.map((item) => (
                <div key={item.label} className="community-stat-pill">
                  <span className="pond-stat-icon" aria-hidden="true">
                    {item.icon}
                  </span>
                  <strong>{item.value}</strong>
                  <span>{item.label}</span>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="community-pond-visual">
          <div className="pond-vignette-stage">
            <LadybugSticker />
            <MiniRimSnailSticker />
            <WaterLilySticker />
            <BigSnailSticker />
            <SittingFrogSticker />
            <PondFloraCluster />

            <div className="pond-wood-rim">
              <div className="pond-water-circle">
                <div className="pond-water-ripples" aria-hidden="true" />
                <div className="pond-github-halo">
                  <GitHubLogo size={68} />
                </div>
                <span className="pond-orb-caption">spixcy / Animora</span>
              </div>
            </div>
          </div>

          <div className="pond-floating-chips" aria-hidden="true">
            <span className="pond-mini-chip pond-mini-chip--butter">✿ Cozy UI</span>
            <span className="pond-mini-chip pond-mini-chip--pastel">✦ Pull Requests</span>
            <span className="pond-mini-chip pond-mini-chip--mint">
              <SmallFrogGlyph size={14} /> Community Pond
            </span>
          </div>
        </div>
      </div>
    </div>
  );

  if (!isStandaloneSection) return inner;

  return (
    <section id="community-pond" className="community-pond-section" aria-label="The Animora Community Pond">
      <div className="container">{inner}</div>
    </section>
  );
}
