import { preloadAssetSource } from '../lib/moduleSourceLoader';
import { AssetPreviewThumb } from './AssetPreviewThumb';
import { HeartIcon } from './Icons';

export function AssetCard({
  asset,
  isFavorite,
  onToggleFavorite,
  onInspect,
  onQuickCopy,
  onOpenInStudio,
}) {
  return (
    <article
      className="resource-card market-card"
      onMouseEnter={() => preloadAssetSource(asset)}
      onFocus={() => preloadAssetSource(asset)}
    >
      <div className={`resource-preview tone-${asset.tone || 'matcha'}`}>
        <div className="resource-badges">
          <span className="badge-pill">{asset.category}</span>
          <span className={`badge-pill ${asset.standalone ? 'badge-pill--free' : 'badge-pill--price'}`}>
            {asset.standalone ? 'Zero deps' : asset.hasThree ? 'Three.js' : 'HTML/CSS/JS'}
          </span>
        </div>

        <button
          type="button"
          className={`wishlist-btn ${isFavorite ? 'is-saved' : ''}`}
          onClick={() => onToggleFavorite(asset.id)}
          aria-label={isFavorite ? `Remove ${asset.name} from favorites` : `Save ${asset.name} to favorites`}
          aria-pressed={isFavorite}
        >
          <HeartIcon filled={isFavorite} />
        </button>

        <AssetPreviewThumb asset={asset} />
      </div>

      <div className="resource-body">
        <h3 className="resource-name">{asset.name}</h3>
        <p className="resource-desc">{asset.description}</p>

        <div className="market-card-meta">
          <span className="resource-format">{asset.formats.join(' · ')}</span>
          {asset.studioTarget && (
            <button
              type="button"
              className="studio-chip-btn"
              onClick={() => onOpenInStudio(asset.studioTarget, asset.name)}
              title="Customize this component in Studio"
            >
              ✎ Studio
            </button>
          )}
        </div>

        <div className="market-card-actions">
          <button
            type="button"
            className="market-btn market-btn--primary"
            onClick={() => onInspect(asset)}
          >
            Preview &amp; Code ↗
          </button>
          <button
            type="button"
            className="market-btn"
            onClick={() => onQuickCopy(asset)}
            title="Copy standalone HTML markup"
          >
            Copy
          </button>
        </div>
      </div>
    </article>
  );
}
