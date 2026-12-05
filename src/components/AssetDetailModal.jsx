import { useEffect, useMemo, useRef, useState } from 'react';
import { copyToClipboard } from '../lib/clipboard';
import { loadAssetSource } from '../lib/moduleSourceLoader';
import { buildZipBlob, triggerBlobDownload } from '../lib/zip';
import { COMPONENT_DOWNLOADS } from '../data/componentDownloads.generated.js';
import { HeartIcon } from './Icons';

function highlightCode(code, lang) {
  if (!code) return null;
  const sample =
    code.length > 55000
      ? code.slice(0, 55000) +
        '\n/* ... truncated in syntax view; full source is copied & downloaded ... */'
      : code;
  const lines = sample.split('\n');
  return lines.map((line, i) => {
    const trimmed = line.trimStart();
    let cls = 'tok-plain';
    if (
      trimmed.startsWith('//') ||
      trimmed.startsWith('/*') ||
      trimmed.startsWith('*') ||
      trimmed.startsWith('<!--')
    ) {
      cls = 'tok-comment';
    } else if ((lang === 'html' || lang === 'svg') && trimmed.startsWith('<')) {
      cls = 'tok-tag';
    } else if (lang === 'css' && (trimmed.endsWith('{') || trimmed.startsWith('@'))) {
      cls = 'tok-sel';
    } else if (
      (lang === 'js' || lang === 'react') &&
      /^(import|export|const|let|var|function|async|return|if|else|for|switch|class|try|catch)\b/.test(
        trimmed,
      )
    ) {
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

export function AssetDetailModal(props) {
  if (!props.asset) return null;
  return <AssetDetailModalInner key={props.asset.id} {...props} />;
}

function AssetDetailModalInner({
  asset,
  isFavorite,
  onToggleFavorite,
  onClose,
  onOpenInStudio,
  onToast,
}) {
  const [payload, setPayload] = useState(() => asset.codePayload || null);
  const [loading, setLoading] = useState(() => !asset.codePayload);
  const [loadError, setLoadError] = useState('');
  const [activeTab, setActiveTab] = useState('html');
  const [stageMode, setStageMode] = useState('default'); // 'default' | 'expanded' | 'full'
  const [reloadNonce, setReloadNonce] = useState(0);
  const [iframeLoaded, setIframeLoaded] = useState(false);
  const [copiedKey, setCopiedKey] = useState('');
  const downloads = COMPONENT_DOWNLOADS[asset.id];
  const installPrompt = downloads?.installationPrompt || payload?.installationPrompt || asset.installationPrompt;

  const codeSectionRef = useRef(null);
  const previewCardRef = useRef(null);
  const iframeRef = useRef(null);
  const iframeCleanupRef = useRef(null);

  useEffect(() => {
    let cancelled = false;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    if (!asset.codePayload) {
      setLoading(true);
      setLoadError('');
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
    }

    return () => {
      cancelled = true;
      document.body.style.overflow = prevOverflow;
      iframeCleanupRef.current?.();
      iframeCleanupRef.current = null;
    };
  }, [asset]);

  useEffect(() => {
    if (!asset) return undefined;
    const onKey = (e) => {
      if (e.key !== 'Escape') return;
      if (stageMode === 'full') {
        setStageMode('default');
      } else {
        onClose();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [asset, stageMode, onClose]);

  const stageModeRef = useRef(stageMode);
  stageModeRef.current = stageMode;

  const handleIframeLoad = () => {
    setIframeLoaded(true);
    iframeCleanupRef.current?.();
    iframeCleanupRef.current = null;
    try {
      const win = iframeRef.current?.contentWindow;
      if (!win) return;
      const onFrameKeyDown = (e) => {
        if (e.key !== 'Escape') return;
        if (stageModeRef.current === 'full') {
          setStageMode('default');
        } else {
          onClose();
        }
      };
      win.addEventListener('keydown', onFrameKeyDown);
      iframeCleanupRef.current = () => {
        try {
          win.removeEventListener('keydown', onFrameKeyDown);
        } catch {
          // ignore if frame navigated away
        }
      };
    } catch {
      // Ignore cross-origin / sandboxed srcDoc frames without weakening sandbox security
    }
  };

  const availableTabs = useMemo(() => {
    if (!asset) return [];
    const tabs = [];
    if (payload?.html && payload.html.trim()) {
      tabs.push({ id: 'html', label: 'HTML', file: payload?.fileNames?.html || `${asset.id}.html` });
    }
    if (payload?.css && payload.css.trim()) {
      tabs.push({ id: 'css', label: 'CSS', file: payload?.fileNames?.css || `${asset.id}.css` });
    }
    if (payload?.js && payload.js.trim()) {
      tabs.push({ id: 'js', label: 'JavaScript', file: payload?.fileNames?.js || `${asset.id}.js` });
    }
    if (payload?.svg && payload.svg.trim()) {
      tabs.push({ id: 'svg', label: 'SVG', file: payload?.fileNames?.svg || `${asset.id}.svg` });
    }
    if (payload?.react && payload.react.trim()) {
      tabs.push({
        id: 'react',
        label: 'React / JSX',
        file: payload?.fileNames?.react || 'Component.jsx',
      });
    }
    tabs.push({ id: 'install', label: 'Installation Instructions', file: 'README.md' });
    return tabs;
  }, [asset, payload]);

  useEffect(() => {
    if (availableTabs.length && !availableTabs.some((t) => t.id === activeTab)) {
      setActiveTab(availableTabs[0].id);
    }
  }, [availableTabs, activeTab]);

  if (!asset) return null;

  const isFullDemo = stageMode === 'full';
  const isExpanded = stageMode === 'expanded';

  const activeCodeText =
    activeTab === 'html'
      ? payload?.html || ''
      : activeTab === 'css'
        ? payload?.css || ''
        : activeTab === 'js'
          ? payload?.js || ''
          : activeTab === 'svg'
            ? payload?.svg || ''
            : activeTab === 'react'
              ? payload?.react || ''
              : downloads?.readme || payload?.readme || asset.installationPrompt || '';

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
      const mime =
        activeTab === 'svg' ? 'image/svg+xml;charset=utf-8' : 'text/plain;charset=utf-8';
      triggerBlobDownload(new Blob([activeCodeText], { type: mime }), activeFileName);
      onToast?.(`Downloaded ${activeFileName}!`);
    } catch {
      onToast?.('Download failed in this browser.');
    }
  };

  const handleDownloadZip = () => {
    if (downloads?.archiveUrl) {
      const link = document.createElement('a');
      link.href = downloads.archiveUrl;
      link.download = `${asset.id}.zip`;
      document.body.appendChild(link);
      link.click();
      link.remove();
      return;
    }
    if (!payload) {
      onToast?.('Component files are still loading.');
      return;
    }
    try {
      const files = [
        ['index.html', payload.packagedIndexHtml || payload.standaloneHtml || payload.html || ''],
        [payload.fileNames?.html || `${asset.id}.html`, payload.html || ''],
        [payload.fileNames?.css || `${asset.id}.css`, payload.css || ''],
        ['README.md', downloads?.readme || payload.readme || installPrompt || ''],
      ];
      if (payload.js && payload.js.trim()) {
        files.push([payload.fileNames?.js || `${asset.id}.js`, payload.js]);
      }
      if (payload.svg && payload.svg.trim()) {
        files.push([payload.fileNames?.svg || `${asset.id}.svg`, payload.svg]);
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

  const handleResetDemo = () => {
    setIframeLoaded(false);
    setReloadNonce((n) => n + 1);
  };

  const handleToggleExpand = () => {
    setStageMode((prev) => (prev === 'expanded' ? 'default' : 'expanded'));
  };

  const handleEnterFullDemo = () => {
    setStageMode('full');
  };

  const handleExitFullDemo = () => {
    setStageMode('default');
  };

  const runtimeChip = asset.hasThree
    ? 'Three.js 3D'
    : asset.dependencies?.includes('HTML5 Canvas 2D')
      ? 'Canvas 2D'
      : asset.standalone
        ? 'Zero Dependencies'
        : 'Interactive';

  return (
    <div
      className={`animora-modal-backdrop ${isFullDemo ? 'is-fulldemo' : ''}`}
      role="dialog"
      aria-modal="true"
      aria-labelledby="detailModalTitle"
      onClick={(e) => {
        if (e.target === e.currentTarget) {
          if (isFullDemo) {
            handleExitFullDemo();
          } else {
            onClose();
          }
        }
      }}
    >
      <div className={`animora-modal ${isFullDemo ? 'animora-modal--fulldemo' : ''}`}>
        {/* 1. Component Header */}
        <div
          key="modal-head"
          className={`animora-modal-head ${isFullDemo ? 'is-hidden-in-fulldemo' : ''}`}
        >
          <div className="animora-modal-head-info">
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
              title={isFavorite ? 'Remove from favorites' : 'Save to favorites'}
            >
              <HeartIcon filled={isFavorite} />
            </button>
            <button
              type="button"
              className="animora-close-btn"
              onClick={onClose}
              aria-label="Close component studio"
              title="Close (Esc)"
            >
              ✕
            </button>
          </div>
        </div>

        {/* 2. Large Interactive Live Preview Studio (stays mounted cleanly across modes) */}
        <div
          key="modal-preview"
          ref={previewCardRef}
          className={`modal-section-card studio-preview-card ${isFullDemo ? 'is-fulldemo' : ''}`}
        >
          <div className="modal-bar studio-preview-bar">
            {isFullDemo ? (
              <>
                <div className="studio-bar-left">
                  <button
                    type="button"
                    className="studio-ctrl-btn studio-ctrl-btn--butter"
                    onClick={handleExitFullDemo}
                  >
                    ← Back to Workspace
                  </button>
                  <span className="studio-fulldemo-title">
                    {asset.emoji} {asset.name}
                  </span>
                  <span className="studio-tech-chip">{asset.category}</span>
                </div>

                <div className="modal-bar-actions">
                  <button
                    type="button"
                    className="studio-ctrl-btn"
                    onClick={handleResetDemo}
                    title="Reset live preview state"
                  >
                    ↻ Reset
                  </button>
                  <button
                    type="button"
                    className="studio-ctrl-btn studio-ctrl-btn--matcha"
                    onClick={handleDownloadZip}
                    disabled={!downloads && !payload}
                  >
                    ⬇ Download ZIP
                  </button>
                  <button
                    type="button"
                    className="animora-close-btn studio-bar-close"
                    onClick={onClose}
                    aria-label="Close component studio"
                    title="Close modal"
                  >
                    ✕
                  </button>
                </div>
              </>
            ) : (
              <>
                <div className="studio-bar-left">
                  <span className="studio-live-indicator">
                    <span className="studio-live-dot" aria-hidden="true" />
                    LIVE INTERACTIVE PREVIEW
                  </span>
                  <span className="studio-tech-chip">{runtimeChip}</span>
                </div>

                <div className="modal-bar-actions">
                  <button
                    type="button"
                    className="studio-ctrl-btn"
                    onClick={handleResetDemo}
                    title="Reset preview interactive state"
                  >
                    ↻ Reset
                  </button>
                  <button
                    type="button"
                    className={`studio-ctrl-btn ${isExpanded ? 'studio-ctrl-btn--active' : ''}`}
                    onClick={handleToggleExpand}
                    aria-pressed={isExpanded}
                  >
                    {isExpanded ? '⤡ Restore Stage' : '⤢ Expand Stage'}
                  </button>
                  <button
                    type="button"
                    className="studio-ctrl-btn studio-ctrl-btn--butter"
                    onClick={handleEnterFullDemo}
                  >
                    ⛶ Open Full Demo
                  </button>
                </div>
              </>
            )}
          </div>

          <div
            className={`modal-preview-frame-wrap ${
              isFullDemo ? 'is-fulldemo' : isExpanded ? 'is-expanded' : ''
            }`}
          >
            {!iframeLoaded && (
              <div className="modal-preview-loading" aria-live="polite">
                Warming up interactive preview…
              </div>
            )}

            {asset.publicUrl ? (
              <iframe
                ref={iframeRef}
                key={`${asset.id}-${reloadNonce}`}
                src={asset.publicUrl}
                title={`${asset.name} interactive preview`}
                className="modal-live-iframe"
                loading="eager"
                onLoad={handleIframeLoad}
              />
            ) : payload?.standaloneHtml ? (
              <iframe
                ref={iframeRef}
                key={`${asset.id}-${reloadNonce}`}
                srcDoc={payload.standaloneHtml}
                title={`${asset.name} interactive preview`}
                className="modal-live-iframe"
                sandbox="allow-scripts"
                onLoad={handleIframeLoad}
              />
            ) : (
              <div className="modal-preview-loading">Preparing standalone component sandbox…</div>
            )}
          </div>
        </div>

        {/* 3. Primary Actions & Download Strip */}
        <div
          key="modal-actions"
          className={`modal-sakuga-actions ${isFullDemo ? 'is-hidden-in-fulldemo' : ''}`}
        >
          <button
            type="button"
            className="btn btn--matcha"
            onClick={handleDownloadZip}
            disabled={!downloads && !payload}
          >
            ⬇ Download ZIP
          </button>

          {downloads?.files?.length > 0 && (
            <details className="modal-source-downloads">
              <summary className="btn">↧ Download Source Files</summary>
              <div className="modal-source-downloads-list">
                {downloads.files.map((file) => (
                  <a key={file.name} href={file.url} download={file.name}>
                    <span>{file.name}</span>
                    <small>{file.required ? 'Required' : 'Optional'}</small>
                  </a>
                ))}
              </div>
            </details>
          )}

          <button
            type="button"
            className="btn btn--butter"
            onClick={() =>
              handleCopy(
                installPrompt,
                'Codex installation prompt copied!',
                'install-prompt',
              )
            }
          >
            {copiedKey === 'install-prompt'
              ? '✓ Prompt Copied!'
              : '📋 Copy Codex Installation Prompt'}
          </button>

          <button
            type="button"
            className="btn"
            onClick={() =>
              codeSectionRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })
            }
          >
            &lt;/&gt; View Source Code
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
              ✎ Customize in Studio
            </button>
          )}
        </div>

        {/* 4. Component Information & Dependencies */}
        <div
          key="modal-info"
          className={`modal-info-grid ${isFullDemo ? 'is-hidden-in-fulldemo' : ''}`}
        >
          <div className="modal-info-box">
            <h3>Component Specs</h3>
            <dl className="modal-spec-list">
              <div>
                <dt>Category</dt>
                <dd>{asset.category}</dd>
              </div>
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
              {downloads?.files?.some((file) => file.name === 'original-source.html') && (
                <div>
                  <dt>Original Source</dt>
                  <dd>
                    <a
                      href={downloads.files.find((file) => file.name === 'original-source.html').url}
                      download="original-source.html"
                    >
                      Download the original page
                    </a>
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
              {payload?.svg &&
                !asset.requiredFiles.some((f) => f.name.endsWith('.svg')) && (
                  <li>
                    <code>{payload.fileNames?.svg || `${asset.id}.svg`}</code>
                    <span> — Extracted standalone vector artwork</span>
                  </li>
                )}
            </ul>
            {asset.events?.length > 0 && (
              <p className="modal-events-note">
                <strong>Events:</strong> {asset.events.join(' · ')}
              </p>
            )}
          </div>
        </div>

        {/* 5. Spacious Code Editor & Source Exporter */}
        <div
          key="modal-code"
          id="modal-code-explorer"
          ref={codeSectionRef}
          className={`modal-section-card ${isFullDemo ? 'is-hidden-in-fulldemo' : ''}`}
        >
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
              <div className="modal-install-top">
                <h4>How to integrate {asset.name}</h4>
                <button
                  type="button"
                  className="tiny-action-btn"
                  onClick={() =>
                    handleCopy(
                      installPrompt,
                      'Installation guide copied!',
                      'install-tab-copy',
                    )
                  }
                >
                  {copiedKey === 'install-tab-copy' ? '✓ Copied Prompt' : '📋 Copy Guide'}
                </button>
              </div>
              <ol>
                {(downloads?.integrationInstructions || asset.installSteps).map((step, idx) => (
                  <li key={idx}>{step}</li>
                ))}
              </ol>

              {downloads?.files?.some((file) => file.required) && (
                <div className="modal-install-block">
                  <strong>Direct Animora source downloads:</strong>
                  <ul className="modal-source-url-list">
                    {downloads.files.filter((file) => file.required).map((file) => (
                      <li key={file.name}>
                        <a href={file.url} download={file.name}>{file.name}</a>
                        <code>{file.installPath}</code>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {asset.headScripts?.length > 0 && (
                <div className="modal-install-block">
                  <strong>Required &lt;head&gt; tags:</strong>
                  <pre className="modal-code-pre modal-code-pre--compact">
                    {asset.headScripts.join('\n')}
                  </pre>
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
