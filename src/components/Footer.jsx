import { GITHUB_URLS } from '../lib/githubApi.js';
import { AnimoraLogo } from './Icons';

export function Footer({ onNavigate, onSelectCategory }) {
  return (
    <footer className="site-footer">
      <div className="container footer-grid">
        <div className="footer-brand">
          <a
            href="#home"
            className="brand"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('home');
            }}
          >
            <AnimoraLogo size={34} />
            <span className="brand-wordmark">
              <span className="brand-name">animora</span>
              <span className="brand-tag">creative ui corner</span>
            </span>
          </a>
          <p className="footer-tagline">
            An independent digital boutique for cozy UI components, playful animations, widgets,
            and warm handcrafted assets.
          </p>
        </div>

        <div className="footer-col">
          <h3 className="footer-heading">Explore</h3>
          <ul className="footer-list">
            <li>
              <button type="button" className="footer-link-btn" onClick={() => onNavigate('home')}>
                Home
              </button>
            </li>
            <li>
              <button type="button" className="footer-link-btn" onClick={() => onNavigate('explore')}>
                Explore Marketplace
              </button>
            </li>
            <li>
              <button type="button" className="footer-link-btn" onClick={() => onNavigate('components')}>
                Components
              </button>
            </li>
            <li>
              <button type="button" className="footer-link-btn" onClick={() => onNavigate('animations')}>
                Animations
              </button>
            </li>
            <li>
              <button type="button" className="footer-link-btn" onClick={() => onNavigate('studio')}>
                Open Studio
              </button>
            </li>
          </ul>
        </div>

        <div className="footer-col">
          <h3 className="footer-heading">Categories</h3>
          <ul className="footer-list">
            <li>
              <button type="button" className="footer-link-btn" onClick={() => onSelectCategory('3D Buttons')}>
                3D Buttons
              </button>
            </li>
            <li>
              <button type="button" className="footer-link-btn" onClick={() => onSelectCategory('Toggle Buttons')}>
                Toggle Buttons
              </button>
            </li>
            <li>
              <button type="button" className="footer-link-btn" onClick={() => onSelectCategory('Animated Text')}>
                Animated Text
              </button>
            </li>
            <li>
              <button type="button" className="footer-link-btn" onClick={() => onSelectCategory('Text Buttons')}>
                Text Buttons
              </button>
            </li>
            <li>
              <button type="button" className="footer-link-btn" onClick={() => onNavigate('resources')}>
                SVG &amp; Token Resources
              </button>
            </li>
          </ul>
        </div>

        <div className="footer-col">
          <h3 className="footer-heading">Community &amp; GitHub</h3>
          <ul className="footer-list" style={{ marginBottom: '0.85rem' }}>
            <li>
              <button type="button" className="footer-link-btn" onClick={() => onNavigate('community')}>
                Community Pond
              </button>
            </li>
            <li>
              <a href={GITHUB_URLS.repo} target="_blank" rel="noopener noreferrer">
                GitHub Repository ↗
              </a>
            </li>
            <li>
              <a href={GITHUB_URLS.contributing} target="_blank" rel="noopener noreferrer">
                Contributing Guide ↗
              </a>
            </li>
            <li>
              <a href={GITHUB_URLS.submitComponent} target="_blank" rel="noopener noreferrer">
                Submit a Component ↗
              </a>
            </li>
            <li>
              <a href={GITHUB_URLS.bugReport} target="_blank" rel="noopener noreferrer">
                Report an Issue ↗
              </a>
            </li>
            <li>
              <a href={GITHUB_URLS.featureRequest} target="_blank" rel="noopener noreferrer">
                Request a Feature ↗
              </a>
            </li>
          </ul>
          <a
            href={GITHUB_URLS.repo}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn--butter btn--sm footer-support-btn"
          >
            ★ Star spixcy/Animora ↗
          </a>
        </div>
      </div>

      <div className="container footer-bottom">
        <span>© 2026 Animora Studio. Handcrafted with cozy care.</span>
        <div className="footer-legal">
          <a href={GITHUB_URLS.repo} target="_blank" rel="noopener noreferrer">
            GitHub
          </a>
          <a href={GITHUB_URLS.contributing} target="_blank" rel="noopener noreferrer">
            Contributing
          </a>
          <button type="button" className="footer-link-btn" onClick={() => onNavigate('community')}>
            Community
          </button>
        </div>
      </div>
    </footer>
  );
}
