import { useEffect, useMemo, useState } from 'react';
import { copyToClipboard } from '../lib/clipboard';
import { loadAssetSource } from '../lib/moduleSourceLoader';
import { buildZipBlob, triggerBlobDownload } from '../lib/zip';
import { HeartIcon } from './Icons';

function highlightCode(code, lang) {
  if (!code) return null;
  // Lightweight safe React-rendered syntax tokenizer (limits highlighting to first 45KB to keep modal snappy)
  const sample = code.length > 45000 ? code.slice(0, 45000) + '\n/* ... truncated in syntax view; full source is copied & downloaded ... */' : code;
  const lines = sample.split('\n');
  return lines.map((line, i) => {
    const trimmed = line.trimStart();
    let cls = 'tok-plain';
    if (trimmed.startsWith('//') || trimmed.startsWith('/*') || trimmed.startsWith('*') || trimmed.startsWith('<!--')) {
      cls = 'tok-comment';
    } else if (lang === 'html' && trimmed.startsWith('<')) {
      cls = 'tok-tag';
    } else if (lang === 'css' && (trimmed.endsWith('{') || trimmed.startsWith('@'))) {
      cls = 'tok-sel';
    } else if ((lang === 'js' || lang === 'react') && /^(import|export|const|let|var|function|return|if|else|for|switch|class)\b/.test(trimmed)) {
      cls = 'tok-kw';
    }
    return (
      <span key={i} className={`code-line ${cls}`}>
        {line}
        {'\n'}
      </span>
    );
  });
}

export function AssetDetailModal({
  asset,
  isFavorite,
  onToggleFavorite,
  onClose,
  onOpenInStudio,
  onToast,
}) {
  const [payload, setPayload] = useState(null);
  const [loading, setLoading] = useState(false);
  const [loadError, setLoadError] = useState('');
  const [activeTab, setActiveTab] = useState('html');
  const [tallPreview, setTallPreview] = useState(false);
  const [copiedKey, setCopiedKey] = useState('');

  useEffect(() => {
    if (!asset) return undefined;
    let cancelled = false;
    setLoading(true);
    setLoadError('');
    setPayload(null);
    setActiveTab('html');
    setTallPreview(false);
    setCopiedKey('');

    loadAssetSource(asset)
      .then((data) => {
        if (!cancelled) {
          setPayload(data);
          setLoading(false);
        }
      })
      .catch((err) => {
        if (!cancelled) {
          setLoadError(err?.message || 'Could not load component source.');
          setLoading(false);
        }
      });

    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => {
      cancelled = true;
      window.removeEventListener('keydown', onKey);
    };
  }, [asset, onClose]);

  const availableTabs = useMemo(() => {
    if (!asset) return [];
    const tabs = [
      { id: 'html', label: 'HTML', file: payload?.fileNames?.html || `${asset.id}.html` },
      { id: 'css', label: 'CSS', file: payload?.fileNames?.css || `${asset.id}.css` },
    ];
    if (payload?.js && payload.js.trim()) {
      tabs.push({ id: 'js', label: 'JavaScript', file: payload?.fileNames?.js || `${asset.id}.js` });
    }
    if (payload?.react && payload.react.trim()) {
      tabs.push({ id: 'react', label: 'React / JSX', file: payload?.fileNames?.react || 'Component.jsx' });
    }
    tabs.push({ id: 'install', label: 'Installation Instructions', file: 'README.md' });
    return tabs;
  }, [asset, payload]);

  if (!asset) return null;

  const activeCodeText =
    activeTab === 'html'
      ? payload?.html || ''
      : activeTab === 'css'
        ? payload?.css || ''
        : activeTab === 'js'
          ? payload?.js || ''
          : activeTab === 'react'
            ? payload?.react || ''
            : payload?.readme || asset.installationPrompt || '';

  const activeFileName =
    availableTabs.find((t) => t.id === activeTab)?.file || `${asset.id}.txt`;

  const handleCopy = async (text, label, key) => {
    if (!text) {
      onToast?.('Nothing available to copy for this tab.');
      return;
    }
    const ok = await copyToClipboard(text);
    if (ok) {
      setCopiedKey(key);
      onToast?.(label);
      setTimeout(() => setCopiedKey((prev) => (prev === key ? '' : prev)), 1800);
    } else {
      onToast?.('Copy failed — browser blocked clipboard access.');
    }
  };

  const handleDownloadActiveFile = () => {
    if (!activeCodeText) {
      onToast?.('Source code is still loading.');
      return;
    }
    try {
      triggerBlobDownload(new Blob([activeCodeText], { type: 'text/plain;charset=utf-8' }), activeFileName);
      onToast?.(`Downloaded ${activeFileName}!`);
    } catch {
      onToast?.('Download failed in this browser.');
    }
  };

  const handleDownloadZip = () => {
    if (!payload) {
      onToast?.('Component files are still loading.');
      return;
    }
    try {
      const files = [
        ['index.html', payload.packagedIndexHtml || payload.standaloneHtml || payload.html],
        [payload.fileNames?.html || `${asset.id}.html`, payload.html || ''],
        [payload.fileNames?.css || `${asset.id}.css`, payload.css || ''],
        ['README.md', payload.readme || asset.installationPrompt || ''],
      ];
      if (payload.js && payload.js.trim()) {
        files.push([payload.fileNames?.js || `${asset.id}.js`, payload.js]);
      }
      if (payload.react && payload.react.trim()) {
        files.push([payload.fileNames?.react || `${asset.id}.jsx`, payload.react]);
      }
      const zipBlob = buildZipBlob(files);
      triggerBlobDownload(zipBlob, `${asset.id}.zip`);
      onToast?.(`Downloaded ${asset.id}.zip!`);
    } catch {
      onToast?.('Could not generate ZIP download.');
    }
  };

  return (
    <div
      className="animora-modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="detailModalTitle"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="animora-modal">
        {/* Modal Header */}
        <div className="animora-modal-head">
          <div>
            <div className="animora-modal-badges">
              <span className="eyebrow-pill eyebrow-pill--matcha">{asset.category}</span>
              <span className="eyebrow-pill eyebrow-pill--butter">
                {asset.standalone ? '✓ Standalone' : 'Runtime CDN'}
              </span>
              {asset.hasReact && (
                <span className="eyebrow-pill eyebrow-pill--sky">React / JSX Ready</span>
              )}
            </div>
            <h2 id="detailModalTitle" className="animora-modal-title">
              {asset.emoji} {asset.name}
            </h2>
            <p className="animora-modal-desc">{asset.description}</p>
          </div>

          <div className="animora-modal-head-actions">
            <button
              type="button"
              className={`wishlist-btn modal-fav-btn ${isFavorite ? 'is-saved' : ''}`}
              onClick={() => onToggleFavorite(asset.id)}
              aria-label={isFavorite ? 'Remove from favorites' : 'Save to favorites'}
              aria-pressed={isFavorite}
            >
              <HeartIcon filled={isFavorite} />
            </button>
            <button
              type="button"
              className="animora-close-btn"
              onClick={onClose}
              aria-label="Close component details"
            >
              ✕
            </button>
          </div>
        </div>

        {/* A. Live Interactive Preview */}
        <div className="modal-section-card">
          <div className="modal-bar">
            <span className="modal-bar-title">LIVE INTERACTIVE PREVIEW</span>
            <div className="modal-bar-actions">
              <button
                type="button"
                className="tiny-action-btn"
                onClick={() => setTallPreview((p) => !p)}
              >
                {tallPreview ? 'Compact stage' : 'Expand stage ↕'}
              </button>
              {asset.publicUrl && (
                <a
                  href={asset.publicUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="tiny-action-btn"
                >
                  Open full demo ↗
                </a>
              )}
            </div>
          </div>

          <div className={`modal-preview-frame-wrap ${tallPreview ? 'is-tall' : ''}`}>
            {asset.publicUrl ? (
              <iframe
                key={asset.id}
                src={asset.publicUrl}
                title={`${asset.name} interactive preview`}
                className="modal-live-iframe"
                loading="eager"
              />
            ) : payload?.standaloneHtml ? (
              <iframe
                key={asset.id}
                srcDoc={payload.standaloneHtml}
                title={`${asset.name} interactive preview`}
                className="modal-live-iframe"
                sandbox="allow-scripts"
              />
            ) : (
              <div className="modal-preview-loading">Preparing live interactive preview…</div>
            )}
          </div>
        </div>

        {/* Sakuga-style Primary Action Strip */}
        <div className="modal-sakuga-actions">
          <button
            type="button"
            className="btn btn--butter"
            onClick={() =>
              handleCopy(
                payload?.installationPrompt || asset.installationPrompt,
                'Installation guide copied!',
                'install-prompt',
              )
            }
          >
            {copiedKey === 'install-prompt'
              ? '✓ Installation Guide Copied!'
              : '📋 Copy Installation Instructions'}
          </button>

          <button type="button" className="btn btn--matcha" onClick={handleDownloadZip} disabled={!payload}>
            ⬇ Download ZIP
          </button>

          {asset.studioTarget && (
            <button
              type="button"
              className="btn"
              onClick={() => {
                onClose();
                onOpenInStudio(asset.studioTarget, asset.name);
              }}
            >
              ✎ Open in Studio
            </button>
          )}
        </div>

        {/* B. Component Information */}
        <div className="modal-info-grid">
          <div className="modal-info-box">
            <h3>Component Specs</h3>
            <dl className="modal-spec-list">
              <div>
                <dt>Standalone</dt>
                <dd>{asset.standalone ? 'Yes — zero npm or CDN packages' : 'Uses external runtime CDN'}</dd>
              </div>
              <div>
                <dt>Dependencies</dt>
                <dd>{asset.dependencies.join(', ')}</dd>
              </div>
              <div>
                <dt>Compatibility</dt>
                <dd>{asset.frameworks.join(', ')}</dd>
              </div>
              {asset.originalPath && (
                <div>
                  <dt>Source Module</dt>
                  <dd>
                    <code>modules/{asset.originalPath}</code>
                  </dd>
                </div>
              )}
            </dl>
          </div>

          <div className="modal-info-box">
            <h3>Required Files &amp; Events</h3>
            <ul className="modal-file-list">
              {asset.requiredFiles.map((f) => (
                <li key={f.name}>
                  <code>{f.name}</code>
                  <span> — {f.role}</span>
                </li>
              ))}
            </ul>
            {asset.events?.length > 0 && (
              <p className="modal-events-note">
                <strong>Events:</strong> {asset.events.join(' · ')}
              </p>
            )}
          </div>
        </div>

        {/* C. Code Tabs & Integration Guide */}
        <div className="modal-section-card">
          <div className="modal-code-header">
            <div className="modal-code-tabs" role="tablist" aria-label="Component source tabs">
              {availableTabs.map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={activeTab === tab.id}
                  className={`modal-code-tab ${activeTab === tab.id ? 'is-active' : ''}`}
                  onClick={() => setActiveTab(tab.id)}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            <div className="modal-code-file-actions">
              <span className="modal-filename-pill">{activeFileName}</span>
              <button
                type="button"
                className="tiny-action-btn"
                onClick={() =>
                  handleCopy(
                    activeCodeText,
                    `${availableTabs.find((t) => t.id === activeTab)?.label || 'Code'} copied!`,
                    `tab-${activeTab}`,
                  )
                }
                disabled={loading || !activeCodeText}
              >
                {copiedKey === `tab-${activeTab}` ? '✓ Copied!' : 'Copy'}
              </button>
              <button
                type="button"
                className="tiny-action-btn"
                onClick={handleDownloadActiveFile}
                disabled={loading || !activeCodeText}
              >
                ⬇ Save file
              </button>
            </div>
          </div>

          {loading ? (
            <div className="modal-code-loading">Loading real component source files…</div>
          ) : loadError ? (
            <div className="modal-code-error">{loadError}</div>
          ) : activeTab === 'install' ? (
            <div className="modal-install-guide">
              <h4>How to integrate {asset.name}</h4>
              <ol>
                {asset.installSteps.map((step, idx) => (
                  <li key={idx}>{step}</li>
                ))}
              </ol>

              {asset.headScripts?.length > 0 && (
                <div className="modal-install-block">
                  <strong>Required &lt;head&gt; tags:</strong>
                  <pre className="modal-code-pre">{asset.headScripts.join('\n')}</pre>
                </div>
              )}

              <div className="modal-install-block">
                <strong>Script loading method:</strong> <code>{asset.scriptTagType}</code>
              </div>

              {asset.exportedSymbols?.length > 0 && (
                <div className="modal-install-block">
                  <strong>Key functions in source:</strong>{' '}
                  {asset.exportedSymbols.map((fn) => (
                    <code key={fn} className="inline-code-chip">
                      {fn}()
                    </code>
                  ))}
                </div>
              )}

              {asset.cssVariables?.length > 0 && (
                <div className="modal-install-block">
                  <strong>Customizable CSS variables:</strong>{' '}
                  {asset.cssVariables.map((v) => (
                    <code key={v} className="inline-code-chip">
                      {v}
                    </code>
                  ))}
                </div>
              )}
            </div>
          ) : (
            <pre className="modal-code-pre" tabIndex={0}>
              <code>{highlightCode(activeCodeText, activeTab)}</code>
            </pre>
          )}
        </div>
      </div>
    </div>
  );
}
