import { useCallback, useEffect, useRef, useState } from 'react';
import { AssetDetailModal } from './components/AssetDetailModal';
import { CategorySection } from './components/CategorySection';
import { CollectionsSection } from './components/CollectionsSection';
import { CommunityPondCard } from './components/CommunityPondCard';
import { CommunityView } from './components/CommunityView';
import { ExploreView } from './components/ExploreView';
import { FeaturedResources } from './components/FeaturedResources';
import { Footer } from './components/Footer';
import { Hero } from './components/Hero';
import { Navbar } from './components/Navbar';
import { ResourcesView } from './components/ResourcesView';
import { StudioView } from './components/StudioView';
import { TickerBand } from './components/TickerBand';
import { ALL_ASSETS } from './data/marketplace';
import { copyToClipboard } from './lib/clipboard';
import { fetchAnimoraCommunityData } from './lib/githubApi';
import { loadAssetSource } from './lib/moduleSourceLoader';

const VALID_PAGES = new Set(['home', 'explore', 'components', 'animations', 'resources', 'community', 'studio']);

function getInitialPageFromHash() {
  if (typeof window === 'undefined') return 'home';
  const h = window.location.hash.replace(/^#/, '');
  if (h.startsWith('st=')) return 'studio';
  if (VALID_PAGES.has(h)) return h;
  return 'home';
}

function getInitialWishlist() {
  try {
    const raw = localStorage.getItem('animora-favorites');
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) return parsed;
    }
  } catch {
    // ignore storage errors
  }
  return ['frog-bounce'];
}

export default function App() {
  const [activePage, setActivePage] = useState(getInitialPageFromHash);
  const [activeCategory, setActiveCategory] = useState('All Assets');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState('featured');
  const [filterMode, setFilterMode] = useState('all');
  const [wishlistIds, setWishlistIds] = useState(getInitialWishlist);
  const [inspectedAsset, setInspectedAsset] = useState(null);
  const [studioTarget, setStudioTarget] = useState(null);
  const [focusSearchCounter, setFocusSearchCounter] = useState(0);
  const [toastState, setToastState] = useState({ msg: '', visible: false });
  const [communityData, setCommunityData] = useState(null);
  const [loadingCommunity, setLoadingCommunity] = useState(true);
  const toastTimerRef = useRef(null);

  useEffect(() => {
    let cancelled = false;
    fetchAnimoraCommunityData()
      .then((data) => {
        if (!cancelled) {
          setCommunityData(data);
          setLoadingCommunity(false);
        }
      })
      .catch(() => {
        if (!cancelled) setLoadingCommunity(false);
      });
    return () => {
      cancelled = true;
    };
  }, []);

  const showToast = useCallback((msg) => {
    if (!msg) return;
    setToastState({ msg, visible: true });
    clearTimeout(toastTimerRef.current);
    toastTimerRef.current = setTimeout(() => {
      setToastState((prev) => ({ ...prev, visible: false }));
    }, 2400);
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem('animora-favorites', JSON.stringify(wishlistIds));
    } catch {
      // ignore storage errors
    }
  }, [wishlistIds]);

  useEffect(() => {
    const onHashChange = () => {
      const next = getInitialPageFromHash();
      setActivePage(next);
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const navigateTo = useCallback((page, options = {}) => {
    const nextPage = VALID_PAGES.has(page) ? page : 'home';
    setActivePage(nextPage);

    if (options.category !== undefined) {
      setActiveCategory(options.category);
    } else if (nextPage === 'components') {
      setActiveCategory('UI Components');
    } else if (nextPage === 'animations') {
      setActiveCategory('Animations');
    } else if (nextPage === 'explore' && options.resetCategory) {
      setActiveCategory('All Assets');
    }

    if (options.filterMode !== undefined) {
      setFilterMode(options.filterMode);
    } else if (nextPage === 'explore' || nextPage === 'components' || nextPage === 'animations') {
      if (!options.keepFilterMode) setFilterMode('all');
    }

    if (!window.location.hash.startsWith('#st=') || nextPage !== 'studio') {
      try {
        window.history.replaceState(null, '', `#${nextPage}`);
      } catch {
        // ignore history error
      }
    }

    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleToggleWishlist = useCallback(
    (id) => {
      setWishlistIds((prev) => {
        const exists = prev.includes(id);
        const next = exists ? prev.filter((item) => item !== id) : [...prev, id];
        showToast(exists ? 'Removed from your favorites.' : 'Saved to your favorites! ♡');
        return next;
      });
    },
    [showToast],
  );

  const handleSelectCategory = useCallback(
    (category) => {
      setFilterMode('all');
      navigateTo('explore', { category });
    },
    [navigateTo],
  );

  const handleOpenFavorites = useCallback(() => {
    setActiveCategory('All Assets');
    setFilterMode('favorites');
    navigateTo('explore', { category: 'All Assets', filterMode: 'favorites', keepFilterMode: true });
  }, [navigateTo]);

  const handleClearFilters = useCallback(() => {
    setActiveCategory('All Assets');
    setSearchQuery('');
    setSortBy('featured');
    setFilterMode('all');
  }, []);

  const handleQuickCopyAsset = useCallback(
    async (asset) => {
      try {
        const payload = await loadAssetSource(asset);
        const ok = await copyToClipboard(payload.html || '');
        showToast(ok ? `${asset.name} HTML copied!` : 'Clipboard copy was blocked by the browser.');
      } catch {
        showToast(`Could not load source for ${asset.name}.`);
      }
    },
    [showToast],
  );

  const handleOpenInStudio = useCallback(
    (target, label) => {
      setStudioTarget(target || null);
      navigateTo('studio');
      if (label) {
        showToast(`Loaded ${label} into Studio ✎`);
      }
    },
    [navigateTo, showToast],
  );

  const handleHeaderSearch = useCallback(
    (val) => {
      setSearchQuery(val);
      setFilterMode('all');
      if (val.trim() && activePage === 'home') {
        setActiveCategory('All Assets');
        navigateTo('explore', { category: 'All Assets' });
        setFocusSearchCounter((c) => c + 1);
      }
    },
    [activePage, navigateTo],
  );

  const clearStudioTarget = useCallback(() => {
    setStudioTarget(null);
  }, []);

  const showingMarketplace =
    activePage === 'explore' || activePage === 'components' || activePage === 'animations';

  return (
    <div className="app-shell">
      <Navbar
        activePage={activePage}
        onNavigate={(p) => {
          if (p === 'explore') {
            setFilterMode('all');
            navigateTo('explore', { resetCategory: true });
          } else {
            navigateTo(p);
          }
        }}
        searchQuery={searchQuery}
        onSearchChange={handleHeaderSearch}
        wishlistCount={wishlistIds.length}
        onOpenFavorites={handleOpenFavorites}
        showingFavorites={showingMarketplace && filterMode === 'favorites'}
      />

      <TickerBand tone="pink" />

      <main>
        {activePage === 'home' && (
          <>
            <Hero
              onExploreLibrary={() => {
                setFilterMode('all');
                navigateTo('explore', { category: 'All Assets' });
              }}
              onOpenStudio={() => navigateTo('studio')}
            />

            <TickerBand tone="butter" />

            <CategorySection onSelectCategory={handleSelectCategory} />

            <FeaturedResources
              wishlistIds={wishlistIds}
              onToggleWishlist={handleToggleWishlist}
              onInspectAsset={setInspectedAsset}
              onQuickCopyAsset={handleQuickCopyAsset}
              onOpenInStudio={handleOpenInStudio}
              onExploreAll={() => {
                setFilterMode('all');
                navigateTo('explore', { category: 'All Assets' });
              }}
            />

            <TickerBand tone="matcha" />

            <CollectionsSection onSelectCategory={handleSelectCategory} />

            <CommunityPondCard
              communityData={communityData}
              onContributeClick={() => navigateTo('community')}
            />
          </>
        )}

        {activePage === 'community' && (
          <CommunityView
            communityData={communityData}
            loadingCommunity={loadingCommunity}
            onBackToExplore={() => navigateTo('explore', { category: 'All Assets' })}
            onToast={showToast}
          />
        )}

        {showingMarketplace && (
          <ExploreView
            assets={ALL_ASSETS}
            eyebrow={
              activePage === 'components'
                ? 'the component cupboard'
                : activePage === 'animations'
                  ? 'the movement meadow'
                  : 'the village marketplace'
            }
            title={
              activePage === 'components'
                ? 'Reusable UI building blocks.'
                : activePage === 'animations'
                  ? 'Playful motion & interactive scenes.'
                  : 'Find your next little thing.'
            }
            subtitle={
              activePage === 'components'
                ? 'Buttons, toggles, cards, inputs, loaders, and feedback pieces — inspect any item for live preview and copy-ready integration.'
                : activePage === 'animations'
                  ? 'Explore the 3D Froggy diorama, animated typing companions, hover mood strands, and spring micro-animations.'
                  : 'Browse all discovered modules and handcrafted UI assets, try live previews, copy production code, and download standalone packages.'
            }
            activeCategory={activeCategory}
            onSelectCategory={(cat) => {
              setFilterMode('all');
              setActiveCategory(cat);
            }}
            searchQuery={searchQuery}
            onSearchChange={setSearchQuery}
            sortBy={sortBy}
            onSortChange={setSortBy}
            filterMode={filterMode}
            onFilterModeChange={setFilterMode}
            wishlistIds={wishlistIds}
            onToggleWishlist={handleToggleWishlist}
            onInspectAsset={setInspectedAsset}
            onQuickCopyAsset={handleQuickCopyAsset}
            onOpenInStudio={handleOpenInStudio}
            onClearFilters={handleClearFilters}
            onBackHome={() => navigateTo('home')}
            focusSearchTrigger={focusSearchCounter}
          />
        )}

        {activePage === 'resources' && (
          <ResourcesView
            onNavigateExplore={() => navigateTo('explore', { category: 'All Assets' })}
            onOpenStudio={() => navigateTo('studio')}
            onToast={showToast}
          />
        )}

        {activePage === 'studio' && (
          <StudioView
            initialTarget={studioTarget}
            onClearInitialTarget={clearStudioTarget}
            onBackToExplore={() => navigateTo('explore', { category: 'All Assets' })}
            onToast={showToast}
          />
        )}
      </main>

      <Footer
        onNavigate={(p) => navigateTo(p)}
        onSelectCategory={handleSelectCategory}
        onToast={showToast}
      />

      <AssetDetailModal
        asset={inspectedAsset}
        isFavorite={inspectedAsset ? wishlistIds.includes(inspectedAsset.id) : false}
        onToggleFavorite={handleToggleWishlist}
        onClose={() => setInspectedAsset(null)}
        onOpenInStudio={handleOpenInStudio}
        onToast={showToast}
      />

      <div
        className={`animora-toast-banner ${toastState.visible ? 'is-visible' : ''}`}
        role="status"
        aria-live="polite"
      >
        {toastState.msg}
      </div>
    </div>
  );
}
