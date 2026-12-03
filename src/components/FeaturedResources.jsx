import { ALL_ASSETS, FEATURED_RESOURCES } from '../data/marketplace';
import { AssetCard } from './AssetCard';

export function FeaturedResources({
  wishlistIds,
  onToggleWishlist,
  onInspectAsset,
  onQuickCopyAsset,
  onOpenInStudio,
  onExploreAll,
}) {
  return (
    <section id="featured" className="resources-section">
      <div className="container">
        <div className="section-header">
          <div>
            <span className="eyebrow-pill eyebrow-pill--butter">
              Featured Shop ✦ Curated Drops
            </span>
            <h2 className="section-title">Take a piece of cozy home.</h2>
          </div>

          <button type="button" className="btn btn--butter btn--sm" onClick={onExploreAll}>
            Explore all {ALL_ASSETS.length} assets →
          </button>
        </div>

        <div className="resource-grid">
          {FEATURED_RESOURCES.map((item) => (
            <AssetCard
              key={item.id}
              asset={item}
              isFavorite={wishlistIds.includes(item.id)}
              onToggleFavorite={onToggleWishlist}
              onInspect={onInspectAsset}
              onQuickCopy={onQuickCopyAsset}
              onOpenInStudio={onOpenInStudio}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
