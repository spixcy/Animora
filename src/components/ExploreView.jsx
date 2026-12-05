import { useMemo, useRef, useEffect } from 'react';
import { CATEGORY_DEFINITIONS, getCategoryCounts } from '../data/marketplace';
import { AssetCard } from './AssetCard';
import { SearchIcon } from './Icons';

const ACTIVE_PATHWAY_IDS = new Set([
  'All Assets',
  '3D Buttons',
  'Cozy 3D Animals',
  'UI Kits',
  'Animated Text',
  'Hover Effects',
  'Text Buttons',
  'Toggle Buttons',
  'Buttons',
  'Loaders',
]);

export function ExploreView({
  assets,
  title = 'Find your next little thing.',
  eyebrow = 'the village marketplace',
  subtitle = 'Browse every module and handcrafted UI piece, test live previews, copy production code, or download standalone files.',
  activeCategory,
  onSelectCategory,
  searchQuery,
  onSearchChange,
  sortBy,
  onSortChange,
  filterMode,
  onFilterModeChange,
  wishlistIds,
  onToggleWishlist,
  onInspectAsset,
  onQuickCopyAsset,
  onOpenInStudio,
  onClearFilters,
  onBackHome,
  focusSearchTrigger,
}) {
  const searchInputRef = useRef(null);

  useEffect(() => {
    if (focusSearchTrigger && searchInputRef.current) {
      searchInputRef.current.focus();
    }
  }, [focusSearchTrigger]);

  const categoryCounts = useMemo(() => getCategoryCounts(assets), [assets]);

  const filteredAssets = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const list = assets.filter((item) => {
      if (filterMode === 'favorites' && !wishlistIds.includes(item.id)) return false;
      if (activeCategory && activeCategory !== 'All Assets') {
        if (activeCategory === 'UI Components') {
          const uiCats = new Set(['Buttons', '3D Buttons', 'Text Buttons', 'Toggle Buttons', 'Cards', 'Navigation', 'Inputs', 'Loaders', 'Feedback', 'Hover Effects']);
          if (!uiCats.has(item.category)) return false;
        } else if (item.category !== activeCategory) {
          return false;
        }
      }
      if (!q) return true;
      return (
        item.name.toLowerCase().includes(q) ||
        item.description.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q) ||
        (item.filename && item.filename.toLowerCase().includes(q)) ||
        item.dependencies.some((d) => d.toLowerCase().includes(q))
      );
    });

    if (sortBy === 'name') {
      return [...list].sort((a, b) => a.name.localeCompare(b.name));
    }
    if (sortBy === 'category') {
      return [...list].sort((a, b) => a.category.localeCompare(b.category) || a.name.localeCompare(b.name));
    }
    if (sortBy === 'standalone') {
      return [...list].sort((a, b) => Number(b.standalone) - Number(a.standalone) || a.name.localeCompare(b.name));
    }
    return list;
  }, [assets, activeCategory, searchQuery, sortBy, filterMode, wishlistIds]);

  return (
    <section id="explore" className="explore-page-section">
      <div className="container">
        <div className="section-header">
          <div>
            <div className="explore-eyebrow-row">
              {onBackHome && (
                <button
                  type="button"
                  className="back-home-symbol-btn"
                  onClick={onBackHome}
                  aria-label="Back to main page"
                  title="Back to main page"
                >
                  <span aria-hidden="true">←</span>
                </button>
              )}
              <span className="eyebrow-pill eyebrow-pill--matcha">{eyebrow}</span>
            </div>
            <h1 className="section-title">{title}</h1>
            <p className="section-subtitle">{subtitle}</p>
          </div>
          <span className="eyebrow-pill eyebrow-pill--butter">
            ✦ {assets.length} handcrafted assets
          </span>
        </div>

        <div className="explore-layout">
          {/* Little Pathways Sidebar */}
          <aside className="pathways-sidebar" aria-label="Little pathways category filter">
            <h2 className="pathways-title">Little pathways</h2>
            <div className="pathways-list" role="tablist" aria-orientation="vertical">
              {CATEGORY_DEFINITIONS.filter((cat) => ACTIVE_PATHWAY_IDS.has(cat.id)).map((cat) => {
                const count = categoryCounts[cat.id] || 0;
                const isSelected = activeCategory === cat.id;
                return (
                  <button
                    key={cat.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    className={`pathways-item ${isSelected ? 'is-active' : ''}`}
                    onClick={() => onSelectCategory(cat.id)}
                  >
                    <span className="pathways-item-label">
                      <span aria-hidden="true">{cat.icon}</span>
                      <span>{cat.title}</span>
                    </span>
                    <small className="pathways-count">{count}</small>
                  </button>
                );
              })}
            </div>

            <div className="pathways-coming-soon">
              <div className="pathways-coming-header">
                <strong>✨ Coming Soon</strong>
                <span className="pathways-soon-pill">More features</span>
              </div>
              <p>
                More craft collections &amp; features are blooming soon here — Cards, Navigation, Inputs, Widgets &amp; more.
              </p>
            </div>

            <div className="pathways-divider" />

            <div className="pathways-tip">
              <strong>🐸 Froggy&apos;s tip</strong>
              <p>
                Open any component to test its live demo, copy standalone HTML/CSS/JS, or grab tailored Sakuga-style installation instructions.
              </p>
            </div>
          </aside>

          {/* Main Catalog Grid */}
          <div className="explore-main">
            <div className="market-toolbar">
              <label className="market-search" aria-label="Search marketplace assets">
                <SearchIcon />
                <input
                  ref={searchInputRef}
                  type="search"
                  placeholder="Search modules, buttons, toggles, typing companions..."
                  value={searchQuery}
                  onChange={(e) => onSearchChange(e.target.value)}
                />
              </label>

              <select
                aria-label="Sort assets"
                value={sortBy}
                onChange={(e) => onSortChange(e.target.value)}
              >
                <option value="featured">Sort: Featured</option>
                <option value="name">Name: A to Z</option>
                <option value="category">Category</option>
                <option value="standalone">Standalone first</option>
              </select>

              <select
                aria-label="Filter all or favorites"
                value={filterMode}
                onChange={(e) => onFilterModeChange(e.target.value)}
              >
                <option value="all">All assets</option>
                <option value="favorites">♡ Favorites only ({wishlistIds.length})</option>
              </select>
            </div>

            <div className="market-results-bar">
              <p className="results-line">
                Showing <strong>{filteredAssets.length}</strong>{' '}
                {filteredAssets.length === 1 ? 'component' : 'components'}
                {activeCategory !== 'All Assets' ? ` in ${activeCategory}` : ''}
                {filterMode === 'favorites' ? ' (Favorites)' : ''}
              </p>
              {(activeCategory !== 'All Assets' || searchQuery.trim() || filterMode !== 'all') && (
                <button type="button" className="btn btn--sm" onClick={onClearFilters}>
                  Clear filters ✕
                </button>
              )}
            </div>

            {filteredAssets.length === 0 ? (
              <div className="empty-state">
                <div style={{ fontSize: '2.5rem', marginBottom: '0.5rem' }} aria-hidden="true">
                  🐸
                </div>
                <p className="empty-state-title">No little treasures matched your search.</p>
                <p className="section-subtitle" style={{ margin: '0 auto 1.25rem' }}>
                  Try clearing your search or picking another pathway from the sidebar.
                </p>
                <button type="button" className="btn btn--butter btn--sm" onClick={onClearFilters}>
                  Show All Assets
                </button>
              </div>
            ) : (
              <div className="market-grid">
                {filteredAssets.map((asset) => (
                  <AssetCard
                    key={asset.id}
                    asset={asset}
                    isFavorite={wishlistIds.includes(asset.id)}
                    onToggleFavorite={onToggleWishlist}
                    onInspect={onInspectAsset}
                    onQuickCopy={onQuickCopyAsset}
                    onOpenInStudio={onOpenInStudio}
                  />
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
