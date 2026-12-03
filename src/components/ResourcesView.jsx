import { SVG_STICKERS } from '../data/builtinAssets';
import { copyToClipboard } from '../lib/clipboard';
import { triggerBlobDownload } from '../lib/zip';

const DESIGN_TOKEN_CSS = `:root {
  --bg-page: #fffdf8;
  --bg-cream: #fdf6e3;
  --bg-parchment: #f5ede0;
  --bg-ink: #1a1a12;
  --sage-dark: #4e8550;
  --sage-mid: #6fa86b;
  --accent-butter: #ffe66d;
  --accent-matcha: #9ee37d;
  --accent-blush: #ffb6c1;
  --accent-sky: #aee5ff;
  --accent-peach: #ffc899;
  --shadow-card: 4px 4px 0 #1a1a12;
}`;

const TOKEN_SWATCHES = [
  { name: 'Cream Page', varName: '--bg-page', hex: '#FFFDF8' },
  { name: 'Warm Cream', varName: '--bg-cream', hex: '#FDF6E3' },
  { name: 'Sage Forest', varName: '--sage-dark', hex: '#4E8550' },
  { name: 'Matcha Mint', varName: '--accent-matcha', hex: '#9EE37D' },
  { name: 'Butter Yellow', varName: '--accent-butter', hex: '#FFE66D' },
  { name: 'Blush Pink', varName: '--accent-blush', hex: '#FFB6C1' },
  { name: 'Sky Blue', varName: '--accent-sky', hex: '#AEE5FF' },
  { name: 'Dark Ink', varName: '--bg-ink', hex: '#1A1A12' },
];

export function ResourcesView({ onNavigateExplore, onOpenStudio, onToast }) {
  const handleCopySvg = async (sticker) => {
    const ok = await copyToClipboard(sticker.svg);
    onToast?.(ok ? `${sticker.name} SVG copied!` : 'Clipboard copy failed.');
  };

  const handleDownloadSvg = (sticker) => {
    try {
      triggerBlobDownload(new Blob([sticker.svg], { type: 'image/svg+xml' }), `${sticker.id}.svg`);
      onToast?.(`Downloaded ${sticker.id}.svg!`);
    } catch {
      onToast?.('Download failed in this browser.');
    }
  };

  const handleCopyTokens = async () => {
    const ok = await copyToClipboard(DESIGN_TOKEN_CSS);
    onToast?.(ok ? 'Design tokens CSS copied!' : 'Clipboard copy failed.');
  };

  return (
    <section id="resources" className="resources-page-section">
      <div className="container">
        <div className="section-header">
          <div>
            <span className="eyebrow-pill eyebrow-pill--peach">
              The Sticker Drawer ✦ Resources
            </span>
            <h1 className="section-title">Little things to decorate with.</h1>
            <p className="section-subtitle">
              Original editable SVG doodles and warm Animora design tokens. Copy crisp SVG markup or download individual files.
            </p>
          </div>
          <div style={{ display: 'flex', gap: '0.6rem', flexWrap: 'wrap' }}>
            <button type="button" className="btn btn--sm" onClick={onNavigateExplore}>
              ← Back to Marketplace
            </button>
            <button type="button" className="btn btn--matcha btn--sm" onClick={onOpenStudio}>
              Open Studio ↗
            </button>
          </div>
        </div>

        <div className="sticker-grid">
          {SVG_STICKERS.map((sticker) => (
            <article key={sticker.id} className="sticker-resource-card">
              <div
                className="sticker-art-box"
                dangerouslySetInnerHTML={{ __html: sticker.svg }}
              />
              <h2 className="sticker-card-title">{sticker.name}</h2>
              <div className="sticker-card-actions">
                <button
                  type="button"
                  className="market-btn market-btn--primary"
                  onClick={() => handleCopySvg(sticker)}
                >
                  Copy SVG ↗
                </button>
                <button
                  type="button"
                  className="market-btn"
                  onClick={() => handleDownloadSvg(sticker)}
                >
                  ⬇ .svg
                </button>
              </div>
            </article>
          ))}
        </div>

        <div className="tokens-showcase-card">
          <div className="section-header" style={{ marginBottom: '1.25rem' }}>
            <div>
              <span className="eyebrow-pill eyebrow-pill--butter">Warm Design Tokens</span>
              <h2 className="section-title" style={{ fontSize: '1.65rem' }}>
                Animora Color &amp; Surface Palette
              </h2>
            </div>
            <button type="button" className="btn btn--butter btn--sm" onClick={handleCopyTokens}>
              Copy CSS Tokens ↗
            </button>
          </div>

          <div className="token-swatch-grid">
            {TOKEN_SWATCHES.map((sw) => (
              <button
                key={sw.varName}
                type="button"
                className="token-swatch-tile"
                onClick={async () => {
                  const ok = await copyToClipboard(sw.hex);
                  onToast?.(ok ? `Copied ${sw.hex} (${sw.name})` : 'Clipboard copy failed.');
                }}
              >
                <span className="token-swatch-color" style={{ background: sw.hex }} />
                <span className="token-swatch-meta">
                  <strong>{sw.name}</strong>
                  <code>{sw.hex}</code>
                </span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
