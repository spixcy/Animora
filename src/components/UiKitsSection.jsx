import { UI_KIT_ASSETS } from '../data/marketplace';
import { AssetCard } from './AssetCard';

export function UiKitsSection({
  wishlistIds,
  onToggleWishlist,
  onInspectAsset,
  onQuickCopyAsset,
  onOpenInStudio,
  onExploreKits,
}) {
  if (!UI_KIT_ASSETS.length) return null;

  return (
    <section id="ui-kits" className="ui-kits-section">
      <div className="container">
        <div className="section-header">
          <div>
            <span className="eyebrow-pill eyebrow-pill--butter">
              ✦ Special Features • UI Kits
            </span>
            <h2 className="section-title">UI Kits &amp; Interactive Design Systems.</h2>
          </div>

          <button type="button" className="btn btn--butter btn--sm" onClick={onExploreKits}>
            Explore {UI_KIT_ASSETS.length} UI Kits →
          </button>
        </div>

        <div className="ui-kits-grid">
          {UI_KIT_ASSETS.map((item) => (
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
