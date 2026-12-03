import { useRef } from 'react';
import { copyToClipboard } from '../lib/clipboard.js';
import { GITHUB_REPO_SLUG, GITHUB_URLS } from '../lib/githubApi.js';
import { CommunityPondCard } from './CommunityPondCard.jsx';

const CONTRIBUTION_CATEGORIES = [
  { icon: '🧩', title: 'UI Components', desc: 'Accessible cards, tabs, badges, drawers, and modular interface primitives.' },
  { icon: '🔘', title: 'CSS Buttons', desc: 'Tactile push states, soft pills, sticker buttons, and pure-CSS micro-effects.' },
  { icon: '🐾', title: '3D Buttons', desc: 'Three.js interactive buttons, character navbars, and WebGL tactile triggers.' },
  { icon: '✨', title: 'Hover Effects', desc: 'Playful cursor-reactive highlights, mood strands, and glossy sheen sweeps.' },
  { icon: '⌨️', title: 'Animated Text', desc: 'Typing companions, kinetic inputs, and expressive text micro-interactions.' },
  { icon: '🎞️', title: 'Micro-Animations', desc: 'Lightweight spring loops, bounce keyframes, and reduced-motion friendly motion.' },
  { icon: '🌗', title: 'Toggle Components', desc: 'Day/night switches, animated toggles, and accessible ARIA switch controls.' },
  { icon: '🌀', title: 'Loaders', desc: 'Patient spinners, bouncing dots, and character-led loading states.' },
  { icon: '☕', title: 'Widgets', desc: 'Cozy timers, weather tiles, habit gardens, mood pickers, and desk companions.' },
  { icon: '🌷', title: 'SVG Illustrations', desc: 'Crisp vector doodles, cute mascots, botanical dividers, and stickers.' },
  { icon: '🧺', title: 'Backgrounds and Visual Effects', desc: 'Seamless CSS gingham/dot patterns, soft grain, and warm surface effects.' },
  { icon: '🛠️', title: 'Creative Tools', desc: 'Color mixers, token generators, and small interactive helper utilities.' },
];

const SUBMISSION_PIPELINE = [
  'Contributor',
  'Fork Animora',
  'Create Component',
  'Test Component',
  'Submit Pull Request',
  'Review',
  'Approval',
  'Marketplace Integration',
];

const SUBMISSION_STEPS = [
  {
    title: 'Fork the Animora repository',
    detail: 'Create your own fork of spixcy/Animora on GitHub so you can work safely on a branch.',
  },
  {
    title: 'Clone your fork locally',
    detail: 'Run git clone on your fork, install dependencies with npm install, and start npm run dev.',
  },
  {
    title: 'Create a separate component folder',
    detail: 'Organize your submission cleanly using kebab-case naming without editing unrelated core files.',
  },
  {
    title: 'Add HTML, CSS, JavaScript & assets',
    detail: 'Include only the files your component genuinely requires so it stays self-contained and easy to copy.',
  },
  {
    title: 'Provide a working preview & installation guide',
    detail: 'Include a real interactive preview and accurate setup instructions in README.md and metadata.json.',
  },
  {
    title: 'Test your component independently',
    detail: 'Verify interactions, keyboard navigation, responsive layout, prefers-reduced-motion, and npm run build.',
  },
  {
    title: 'Submit a Pull Request for review',
    detail: 'Open a PR against spixcy/Animora. Maintainers review all submissions before marketplace integration.',
  },
];

const FOLDER_STRUCTURE_TEXT = `component-name/
├── preview.html
├── component.html
├── component.css
├── component.js
├── thumbnail.png
├── README.md
└── metadata.json`;

const METADATA_TEMPLATE = `{
  "name": "Lilypad Bounce Button",
  "description": "A tactile sage-green button with spring hover lift.",
  "category": "CSS Buttons",
  "author": {
    "github": "your-username",
    "url": "https://github.com/your-username"
  },
  "preview": {
    "entry": "preview.html",
    "interactive": true
  },
  "requiredFiles": ["component.html", "component.css"],
  "dependencies": [],
  "standalone": true,
  "installation": {
    "scriptType": "none",
    "events": ["CSS :hover, :active, :focus-visible"]
  }
}`;

export function CommunityView({ communityData, loadingCommunity, onBackToExplore, onToast }) {
  const contributeSectionRef = useRef(null);
  const contributors = communityData?.contributors;

  const scrollToContribute = () => {
    contributeSectionRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const handleCopyTemplate = async (text, label) => {
    const ok = await copyToClipboard(text);
    onToast?.(ok ? label : 'Clipboard copy was blocked by the browser.');
  };

  return (
    <div className="community-page">
      <section className="community-hero-wrap">
        <div className="container">
          <div className="community-top-bar">
            <button type="button" className="btn btn--sm" onClick={onBackToExplore}>
              ← Back to Marketplace
            </button>
            <span className="eyebrow-pill eyebrow-pill--matcha">
              Animora Galaxy ✦ {GITHUB_REPO_SLUG}
            </span>
          </div>

          <CommunityPondCard
            communityData={communityData}
            onContributeClick={scrollToContribute}
            contributeLabel="Contribute to Animora ↓"
            isStandaloneSection={false}
          />
        </div>
      </section>

      {/* Contribution Categories & Submission Guide */}
      <section ref={contributeSectionRef} id="contribute-guide" className="community-contribute-section">
        <div className="container">
          <div className="section-header">
            <div>
              <span className="eyebrow-pill eyebrow-pill--butter">
                Contribute ✦ Build With Us
              </span>
              <h1 className="section-title">Share your cozy creation with the pond.</h1>
              <p className="section-subtitle">
                Every approved component is reviewed for visual warmth, standalone portability, keyboard accessibility, and reduced-motion support before entering the Animora marketplace.
              </p>
            </div>
            <div className="community-cta-cluster">
              <a
                href={GITHUB_URLS.submitComponent}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn--matcha"
              >
                Submit Your Creation ↗
              </a>
              <a
                href={GITHUB_URLS.contributing}
                target="_blank"
                rel="noopener noreferrer"
                className="btn"
              >
                CONTRIBUTING.md ↗
              </a>
            </div>
          </div>

          <div className="contribute-cat-grid">
            {CONTRIBUTION_CATEGORIES.map((cat) => (
              <article key={cat.title} className="contribute-cat-card">
                <span className="contribute-cat-icon" aria-hidden="true">
                  {cat.icon}
                </span>
                <div>
                  <h3>{cat.title}</h3>
                  <p>{cat.desc}</p>
                </div>
              </article>
            ))}
          </div>

          {/* Workflow Pipeline */}
          <div className="community-workflow-card">
            <div className="community-workflow-head">
              <div>
                <span className="eyebrow-pill eyebrow-pill--sky">Review &amp; Integration Flow</span>
                <h2>How Contributions Reach the Marketplace</h2>
              </div>
              <a
                href={GITHUB_URLS.fork}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn--butter btn--sm"
              >
                Fork spixcy/Animora ↗
              </a>
            </div>

            <ol className="pipeline-strip" aria-label="Contribution approval workflow">
              {SUBMISSION_PIPELINE.map((stage, idx) => (
                <li key={stage} className="pipeline-step">
                  <span className="pipeline-num">{idx + 1}</span>
                  <span>{stage}</span>
                </li>
              ))}
            </ol>

            <div className="submission-details-grid">
              <div className="submission-steps-box">
                <h3>7-Step Submission Guide</h3>
                <ol className="submission-steps-list">
                  {SUBMISSION_STEPS.map((s) => (
                    <li key={s.title}>
                      <strong>{s.title}</strong>
                      <span>{s.detail}</span>
                    </li>
                  ))}
                </ol>
              </div>

              <div className="submission-structure-box">
                <div className="structure-block">
                  <div className="structure-head">
                    <h3>Reusable Folder Structure</h3>
                    <button
                      type="button"
                      className="tiny-action-btn"
                      onClick={() => handleCopyTemplate(FOLDER_STRUCTURE_TEXT, 'Folder structure copied!')}
                    >
                      Copy
                    </button>
                  </div>
                  <p className="structure-note">Include only the files your specific component actually needs.</p>
                  <pre className="modal-code-pre">{FOLDER_STRUCTURE_TEXT}</pre>
                </div>

                <div className="structure-block">
                  <div className="structure-head">
                    <h3>metadata.json Template</h3>
                    <button
                      type="button"
                      className="tiny-action-btn"
                      onClick={() => handleCopyTemplate(METADATA_TEMPLATE, 'metadata.json template copied!')}
                    >
                      Copy
                    </button>
                  </div>
                  <pre className="modal-code-pre">{METADATA_TEMPLATE}</pre>
                </div>
              </div>
            </div>

            {/* Quick GitHub Issue & PR Action Strip */}
            <div className="github-actions-strip">
              <a
                href={GITHUB_URLS.submitComponent}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn--matcha btn--sm"
              >
                ✨ Submit Component Proposal ↗
              </a>
              <a
                href={GITHUB_URLS.pulls}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn--sm"
              >
                Open Pull Requests ↗
              </a>
              <a
                href={GITHUB_URLS.bugReport}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn--sm"
              >
                🐞 Report an Issue ↗
              </a>
              <a
                href={GITHUB_URLS.featureRequest}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn--sm"
              >
                💡 Request a Feature ↗
              </a>
            </div>
          </div>

          {/* Licensing & Terms Notice (accurate per requirement I) */}
          <div className="community-license-notice" role="note">
            <span className="license-icon" aria-hidden="true">📜</span>
            <div>
              <strong>Contribution &amp; Licensing Terms Notice</strong>
              <p>
                Animora does not currently publish an open-source license file. External contribution ownership, licensing, and marketplace integration terms are established by the repository owner (<code>spixcy</code>) during Pull Request review prior to accepting code.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* F. Little Creators Behind Animora (Real GitHub Contributors) */}
      <section id="contributors" className="community-creators-section">
        <div className="container">
          <div className="section-header">
            <div>
              <span className="eyebrow-pill eyebrow-pill--blush">
                GitHub Contributors ✦ Real Profiles
              </span>
              <h2 className="section-title">Little Creators Behind Animora</h2>
              <p className="section-subtitle">
                Public contributors retrieved live from <code>api.github.com/repos/spixcy/Animora</code>.
              </p>
            </div>
            <a
              href={GITHUB_URLS.submitComponent}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn--butter btn--sm"
            >
              Become a Contributor ↗
            </a>
          </div>

          {loadingCommunity ? (
            <div className="creators-empty-card">
              <span style={{ fontSize: '2rem' }} aria-hidden="true">🐸</span>
              <p>Checking the pond for contributors…</p>
            </div>
          ) : Array.isArray(contributors) && contributors.length > 0 ? (
            <div className="creators-grid">
              {contributors.map((person) => (
                <a
                  key={person.login}
                  href={person.profileUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="creator-card"
                >
                  <img
                    src={person.avatarUrl}
                    alt={`${person.login}'s GitHub avatar`}
                    className="creator-avatar"
                    loading="lazy"
                  />
                  <div className="creator-info">
                    <strong>@{person.login}</strong>
                    {typeof person.contributions === 'number' && (
                      <span>
                        {person.contributions}{' '}
                        {person.contributions === 1 ? 'contribution' : 'contributions'}
                      </span>
                    )}
                    <small>View GitHub profile ↗</small>
                  </div>
                </a>
              ))}
            </div>
          ) : (
            <div className="creators-empty-card">
              <div style={{ fontSize: '2.4rem', marginBottom: '0.4rem' }} aria-hidden="true">
                🐸🌿
              </div>
              <h3>The pond is waiting for its first little creators!</h3>
              <p>
                {contributors === null
                  ? 'Live contributor details from GitHub are temporarily unavailable (API rate limit or offline), or you can view contributors directly on GitHub.'
                  : 'Be the very first external contributor to add a cozy component to spixcy/Animora.'}
              </p>
              <div style={{ display: 'flex', gap: '0.6rem', justifyContent: 'center', flexWrap: 'wrap', marginTop: '0.9rem' }}>
                <a
                  href={GITHUB_URLS.submitComponent}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn--matcha btn--sm"
                >
                  Become the First Contributor ↗
                </a>
                <a
                  href={GITHUB_URLS.repo}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn--sm"
                >
                  View Repository ↗
                </a>
              </div>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
