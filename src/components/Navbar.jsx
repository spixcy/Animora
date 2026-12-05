import { useEffect, useState } from 'react';
import { NAV_LINKS } from '../data/marketplace';
import { GITHUB_URLS } from '../lib/githubApi.js';
import {
  AnimoraLogo,
  GitHubIcon,
  HeartIcon,
  MenuIcon,
  NavIcon,
  PeekingFrogMascot,
  SearchIcon,
  SparkleDecorIcon,
} from './Icons';

export function Navbar({
  activePage,
  onNavigate,
  searchQuery,
  onSearchChange,
  wishlistCount,
  onOpenFavorites,
  showingFavorites,
}) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, []);

  const handleLinkClick = (e, item) => {
    e.preventDefault();
    setMenuOpen(false);
    onNavigate(item.page);
  };

  return (
    <header className={`navbar ${scrolled ? 'navbar--scrolled' : ''}`}>
      <div className="container navbar-inner">
        <div className="brand-cluster">
          <span className="nav-brand-sparkle" aria-hidden="true">
            <SparkleDecorIcon size={18} outlined={false} />
          </span>
          <a
            href="#home"
            className="brand"
            onClick={(e) => {
              e.preventDefault();
              setMenuOpen(false);
              onNavigate('home');
            }}
          >
            <AnimoraLogo size={38} />
            <span className="brand-wordmark">
              <span className="brand-name">animora</span>
              <span className="brand-tag">cozy ui shop ♡</span>
            </span>
          </a>
          <span className="brand-divider" aria-hidden="true" />
        </div>

        <nav className="nav-links" aria-label="Main navigation">
          {NAV_LINKS.map((item) => {
            const isActive = activePage === item.page;
            return (
              <a
                key={item.label}
                href={item.href}
                aria-current={isActive ? 'page' : undefined}
                className={`nav-link ${isActive ? 'nav-link--active' : ''}`}
                onClick={(e) => handleLinkClick(e, item)}
              >
                <NavIcon page={item.page} />
                <span>{item.label}</span>
              </a>
            );
          })}
        </nav>

        <div className="nav-actions">
          <label className="nav-search" aria-label="Search UI resources">
            <SearchIcon />
            <input
              type="search"
              placeholder="Search assets..."
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter') {
                  onNavigate('explore');
                }
              }}
            />
          </label>

          <button
            type="button"
            className={`icon-pill ${showingFavorites ? 'icon-pill--active' : ''}`}
            onClick={() => {
              setMenuOpen(false);
              onOpenFavorites();
            }}
            aria-label={`Saved favorites (${wishlistCount})`}
            aria-pressed={showingFavorites}
            title="View saved favorites"
          >
            <HeartIcon filled={wishlistCount > 0 || showingFavorites} />
            <span className="wishlist-badge">{wishlistCount}</span>
          </button>

          <div className="nav-right-mascot-wrap">
            <PeekingFrogMascot />
            <a
              href={GITHUB_URLS.repo}
              target="_blank"
              rel="noopener noreferrer"
              className="account-pill github-nav-pill"
              aria-label="Open Animora GitHub repository"
              title="View spixcy/Animora on GitHub"
            >
              <GitHubIcon />
              <span className="account-label">GitHub</span>
            </a>
          </div>

          <button
            type="button"
            className="mobile-menu-btn"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            <MenuIcon open={menuOpen} />
          </button>
        </div>
      </div>

      {menuOpen && (
        <div
          className="mobile-drawer"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation menu"
        >
          <div className="mobile-drawer-top">
            <button
              type="button"
              className="mobile-close-btn"
              aria-label="Close navigation menu"
              onClick={() => setMenuOpen(false)}
            >
              <MenuIcon open />
            </button>
          </div>

          <nav className="mobile-drawer-nav" aria-label="Mobile navigation">
            <div className="mobile-links">
              {NAV_LINKS.map((item) => {
                const isActive = activePage === item.page;
                return (
                  <a
                    key={item.label}
                    href={item.href}
                    className={`mobile-link ${isActive ? 'mobile-link--active' : ''}`}
                    onClick={(e) => handleLinkClick(e, item)}
                  >
                    <NavIcon page={item.page} />
                    <span>{item.label}</span>
                  </a>
                );
              })}
            </div>

            <hr className="mobile-divider" />

            <a
              href={GITHUB_URLS.repo}
              target="_blank"
              rel="noopener noreferrer"
              className="mobile-link mobile-link-btn"
              onClick={() => setMenuOpen(false)}
            >
              GitHub ↗
            </a>

            <label className="mobile-search" aria-label="Search UI resources">
              <SearchIcon />
              <input
                type="search"
                placeholder="Search components, animations..."
                value={searchQuery}
                onChange={(e) => onSearchChange(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') {
                    setMenuOpen(false);
                    onNavigate('explore');
                  }
                }}
              />
            </label>
          </nav>
        </div>
      )}
    </header>
  );
}
