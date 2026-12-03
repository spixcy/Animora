import { GITHUB_REPO_SLUG, GITHUB_URLS } from '../lib/githubApi.js';

export function GitHubLogo({ size = 54 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 1.27a11 11 0 0 0-3.48 21.46c.55.1.75-.24.75-.53v-1.85c-3.06.66-3.7-1.47-3.7-1.47-.5-1.27-1.22-1.6-1.22-1.6-1-.68.08-.67.08-.67 1.1.08 1.68 1.13 1.68 1.13.98 1.68 2.57 1.2 3.2.92.1-.71.38-1.2.7-1.48-2.44-.28-5-1.22-5-5.43 0-1.2.43-2.18 1.13-2.95-.11-.28-.49-1.4.11-2.92 0 0 .92-.3 3.02 1.13a10.5 10.5 0 0 1 5.5 0c2.1-1.43 3.02-1.13 3.02-1.13.6 1.52.22 2.64.11 2.92.7.77 1.13 1.75 1.13 2.95 0 4.22-2.57 5.14-5.02 5.42.39.34.74 1.01.74 2.04v3.02c0 .29.2.63.76.53A11 11 0 0 0 12 1.27Z" />
    </svg>
  );
}

function PondFrogBadge() {
  return (
    <svg width="64" height="58" viewBox="0 0 80 72" fill="none" aria-hidden="true" className="pond-frog-doodle">
      <ellipse cx="40" cy="60" rx="34" ry="8" fill="#4e8550" opacity="0.45" />
      <circle cx="26" cy="24" r="10" fill="#9ee37d" stroke="#1a1a12" strokeWidth="2.6" />
      <circle cx="54" cy="24" r="10" fill="#9ee37d" stroke="#1a1a12" strokeWidth="2.6" />
      <circle cx="26" cy="23" r="3.4" fill="#1a1a12" />
      <circle cx="54" cy="23" r="3.4" fill="#1a1a12" />
      <circle cx="27.2" cy="21.8" r="1.2" fill="#ffffff" />
      <circle cx="55.2" cy="21.8" r="1.2" fill="#ffffff" />
      <ellipse cx="40" cy="41" rx="23" ry="17" fill="#9ee37d" stroke="#1a1a12" strokeWidth="2.6" />
      <ellipse cx="40" cy="45" rx="14" ry="9.5" fill="#fdf6e3" opacity="0.9" />
      <circle cx="22" cy="41" r="3.4" fill="#ffb6c1" />
      <circle cx="58" cy="41" r="3.4" fill="#ffb6c1" />
      <path d="M34 40c3 3.5 9 3.5 12 0" stroke="#1a1a12" strokeWidth="2.4" strokeLinecap="round" />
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
    typeof contribCount === 'number' ? { label: 'Contributors', value: contribCount, icon: '🐸' } : null,
  ].filter(Boolean);

  const inner = (
    <div className="community-pond-card">
      <div className="community-pond-glow" aria-hidden="true" />
      <div className="community-pond-accent" aria-hidden="true" />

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

          <h2 className="community-pond-title">Grow Something Lovely With Us.</h2>
          <p className="community-pond-desc">
            The Animora Community Pond is where cozy UI components, playful animations, and tiny interactive critters come together. Star the repository, share your creations, or help polish the pond.
          </p>

          <div className="community-pond-actions">
            <a
              href={GITHUB_URLS.repo}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn--butter"
            >
              <span>★ Star on GitHub</span>
            </a>

            <button
              type="button"
              className="btn btn--matcha"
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
              Browse Source ↗
            </a>
          </div>

          {statItems.length > 0 && (
            <div className="community-stats-row" aria-label="Live GitHub repository statistics">
              {statItems.map((item) => (
                <div key={item.label} className="community-stat-pill">
                  <span aria-hidden="true">{item.icon}</span>
                  <strong>{item.value}</strong>
                  <span>{item.label}</span>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="community-pond-visual">
          <div className="pond-github-orb">
            <GitHubLogo size={68} />
            <PondFrogBadge />
            <span className="pond-orb-caption">spixcy / Animora</span>
          </div>
          <div className="pond-floating-chips" aria-hidden="true">
            <span className="pond-mini-chip">✿ Cozy UI</span>
            <span className="pond-mini-chip pond-mini-chip--pastel">✦ Pull Requests</span>
            <span className="pond-mini-chip pond-mini-chip--mint">🐸 Community Pond</span>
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
