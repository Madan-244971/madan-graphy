import React, { useEffect, useMemo, useRef, useState } from 'react';
import { CHAPTERS, ChapterId, FRAMES, FocusSpot } from './data/frames';

type ViewMode = 'welcome' | 'stage';

const photoSrc = (file: string) => `/selected/${encodeURIComponent(file)}`;

const pad = (n: number) => String(n).padStart(2, '0');

interface SpotOverlayProps {
  spots: [FocusSpot, FocusSpot, FocusSpot];
  activeSpot: string | null;
  onSelect: (id: string | null) => void;
  compact?: boolean;
}

const SpotOverlay: React.FC<SpotOverlayProps> = ({ spots, activeSpot, onSelect, compact = false }) => {
  return (
    <div
      className="spots-layer"
      onClick={(e) => {
        if (e.target === e.currentTarget) onSelect(null);
      }}
    >
      {spots.map((spot) => {
        const isActive = activeSpot === spot.id;
        const hasOther = activeSpot !== null && !isActive;
        const lineAlignClass = `align-${spot.align}`;
        return (
          <button
            key={spot.id}
            type="button"
            className={`spot ${isActive ? 'active' : ''} ${hasOther ? 'dimmed' : ''} ${compact ? 'compact' : ''}`}
            style={{
              left: `${spot.x}%`,
              top: `${spot.y}%`,
              width: `${spot.w}%`,
              height: `${spot.h}%`,
            }}
            onClick={(e) => {
              e.stopPropagation();
              onSelect(isActive ? null : spot.id);
            }}
            onMouseEnter={() => onSelect(spot.id)}
            onMouseLeave={() => onSelect(null)}
            aria-label={`${spot.id} ${spot.label}: ${spot.line}`}
          >
            <span className="corner tl" />
            <span className="corner tr" />
            <span className="corner bl" />
            <span className="corner br" />
            <span className="spot-pin">{spot.id}</span>
            {!compact && (
              <span className={`spot-note ${lineAlignClass}`}>
                <i className="leader" />
                <span className="note-card">
                  <strong>{spot.label}</strong>
                  <span>{spot.line}</span>
                </span>
              </span>
            )}
          </button>
        );
      })}
    </div>
  );
};

const getInitialStateFromHash = (): { view: ViewMode; index: number } => {
  if (typeof window !== 'undefined') {
    const match = window.location.hash.match(/^#frame-(\d+)$/);
    if (match) {
      const targetId = Number(match[1]);
      const idx = FRAMES.findIndex((f) => f.id === targetId);
      if (idx >= 0) return { view: 'stage', index: idx };
    }
  }
  return { view: 'welcome', index: 0 };
};

const Experience: React.FC = () => {
  const initial = useMemo(() => getInitialStateFromHash(), []);
  const [chapter, setChapter] = useState<ChapterId>('all');
  const [view, setView] = useState<ViewMode>(initial.view);
  const [activeIndex, setActiveIndex] = useState(initial.index);
  const [activeSpot, setActiveSpot] = useState<string | null>(null);
  const [lastSpotObj, setLastSpotObj] = useState<FocusSpot | null>(null);
  const [lightbox, setLightbox] = useState(false);
  const [coverSpotHover, setCoverSpotHover] = useState(false);

  const railRef = useRef<HTMLDivElement>(null);
  const swipeStartRef = useRef<{ x: number; y: number } | null>(null);

  const onTouchStart = (e: React.TouchEvent) => {
    const t = e.touches[0];
    swipeStartRef.current = { x: t.clientX, y: t.clientY };
  };

  const onTouchEnd = (e: React.TouchEvent) => {
    const start = swipeStartRef.current;
    swipeStartRef.current = null;
    if (!start) return;
    const t = e.changedTouches[0];
    const dx = t.clientX - start.x;
    const dy = t.clientY - start.y;
    if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy) * 1.4) {
      if (dx < 0) goNext();
      else goPrev();
    }
  };

  const visibleFrames = useMemo(
    () => (chapter === 'all' ? FRAMES : FRAMES.filter((f) => f.chapter === chapter)),
    [chapter]
  );

  const safeIndex = Math.min(Math.max(activeIndex, 0), Math.max(0, visibleFrames.length - 1));
  const current = visibleFrames[safeIndex] || FRAMES[0];
  const currentSpotObj = activeSpot ? current.spots.find((s) => s.id === activeSpot) || null : null;

  useEffect(() => {
    if (currentSpotObj) {
      setLastSpotObj(currentSpotObj);
    }
  }, [currentSpotObj]);

  useEffect(() => {
    setLastSpotObj(null);
  }, [current.id]);

  const spotClipObj = currentSpotObj || lastSpotObj;
  const isSelectiveBW = Boolean(currentSpotObj);
  const colorClipStyle = spotClipObj
    ? `inset(${spotClipObj.y}% ${100 - (spotClipObj.x + spotClipObj.w)}% ${100 - (spotClipObj.y + spotClipObj.h)}% ${spotClipObj.x}%)`
    : 'inset(0% 0% 0% 0%)';
  const baseImageFilter = isSelectiveBW
    ? 'grayscale(1) contrast(1.08) brightness(0.78)'
    : 'none';

  const goPrev = () => {
    setActiveSpot(null);
    setActiveIndex((i) => (i - 1 + visibleFrames.length) % visibleFrames.length);
  };

  const goNext = () => {
    setActiveSpot(null);
    setActiveIndex((i) => (i + 1) % visibleFrames.length);
  };

  const handleChapterChange = (next: ChapterId) => {
    setChapter(next);
    setActiveIndex(0);
    setActiveSpot(null);
  };

  // Keyboard shortcuts
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) return;
      if (view === 'welcome') {
        if (e.key === 'Enter') setView('stage');
        return;
      }
      if (e.key === 'ArrowRight') {
        if (view === 'stage' || lightbox) goNext();
      } else if (e.key === 'ArrowLeft') {
        if (view === 'stage' || lightbox) goPrev();
      } else if (e.key === 'Escape') {
        setLightbox(false);
        setActiveSpot(null);
      } else if (e.key === '1' || e.key === '2' || e.key === '3') {
        const spotId = `0${e.key}`;
        setActiveSpot((prev) => (prev === spotId ? null : spotId));
      } else if (e.key.toLowerCase() === 'f' && view === 'stage') {
        setLightbox((v) => !v);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  });

  // Auto-scroll active thumbnail into view
  useEffect(() => {
    if (view !== 'stage') return;
    const el = railRef.current?.querySelector(`[data-thumb="${safeIndex}"]`);
    el?.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' });
  }, [safeIndex, view, chapter]);

  // Preload adjacent frames so swiping feels instant on mobile
  useEffect(() => {
    if (view !== 'stage' || visibleFrames.length < 2) return;
    const nextIdx = (safeIndex + 1) % visibleFrames.length;
    const prevIdx = (safeIndex - 1 + visibleFrames.length) % visibleFrames.length;
    [visibleFrames[nextIdx], visibleFrames[prevIdx]].forEach((f) => {
      if (!f) return;
      const pre = new Image();
      pre.src = photoSrc(f.file);
    });
  }, [safeIndex, view, visibleFrames]);

  const progressPct = visibleFrames.length > 0 ? ((safeIndex + 1) / visibleFrames.length) * 100 : 0;

  const countForChapter = (id: ChapterId) =>
    id === 'all' ? FRAMES.length : FRAMES.filter((f) => f.chapter === id).length;

  const coverFrame = FRAMES[0];
  const coverTeaserSpot = coverFrame.spots[0];

  const enterChapter = (id: ChapterId) => {
    setChapter(id);
    setActiveIndex(0);
    setActiveSpot(null);
    setView('stage');
  };

  return (
    <div className={`app mode-${view}`}>
      {/* ─── WELCOME COVER ─── */}
      {view === 'welcome' && (
        <main className="welcome-page">
          <div className="welcome-bg">
            <img
              src={photoSrc(coverFrame.file)}
              alt=""
              aria-hidden="true"
              className={coverSpotHover ? 'is-bw' : ''}
            />
            <img
              src={photoSrc(coverFrame.file)}
              alt=""
              aria-hidden="true"
              className={`welcome-color-reveal ${coverSpotHover ? 'visible' : ''}`}
              style={{
                clipPath: `inset(${coverTeaserSpot.y}% ${100 - (coverTeaserSpot.x + coverTeaserSpot.w)}% ${100 - (coverTeaserSpot.y + coverTeaserSpot.h)}% ${coverTeaserSpot.x}%)`,
              }}
            />
            <div className="welcome-scrim" />
          </div>

          <header className="welcome-top">
            <div className="welcome-brand">
              <span className="pulse" />
              <span className="brand-name">
                MADAN<span>.</span>GRAPHY
              </span>
            </div>
            <span className="welcome-issue">ISSUE 01 · 2026 · {FRAMES.length} FRAMES</span>
          </header>

          <section className="welcome-body">
            <div className="welcome-copy">
              <span className="welcome-kicker">Every pixel holds a moment.</span>
              <h1>
                Stories held
                <br />
                <em>inside light.</em>
              </h1>
              <p>
                {FRAMES.length} uncropped field photographs. Hover or tap any mark to drop the
                frame to monochrome and reveal its story in color.
              </p>

              <div className="welcome-ctas">
                <button
                  type="button"
                  className="cta-primary"
                  onClick={() => {
                    setChapter('all');
                    setActiveIndex(0);
                    setActiveSpot(null);
                    setView('stage');
                  }}
                >
                  <span>Enter Gallery</span>
                  <b>→</b>
                </button>
              </div>
            </div>

            <button
              type="button"
              className={`welcome-preview ${coverSpotHover ? 'active' : ''}`}
              onMouseEnter={() => setCoverSpotHover(true)}
              onMouseLeave={() => setCoverSpotHover(false)}
              onClick={() => {
                setChapter('all');
                setActiveIndex(0);
                setActiveSpot(coverTeaserSpot.id);
                setView('stage');
              }}
              aria-label="Preview interactive selective-color mark"
            >
              <span className="wp-img-wrap" style={{ aspectRatio: `${coverFrame.width} / ${coverFrame.height}` }}>
                <img
                  src={photoSrc(coverFrame.file)}
                  alt={coverFrame.title}
                  className={coverSpotHover ? 'is-bw' : ''}
                />
                <img
                  src={photoSrc(coverFrame.file)}
                  alt=""
                  aria-hidden="true"
                  className={`wp-color ${coverSpotHover ? 'visible' : ''}`}
                  style={{
                    clipPath: `inset(${coverTeaserSpot.y}% ${100 - (coverTeaserSpot.x + coverTeaserSpot.w)}% ${100 - (coverTeaserSpot.y + coverTeaserSpot.h)}% ${coverTeaserSpot.x}%)`,
                  }}
                />
                <span
                  className="wp-reticle"
                  style={{
                    left: `${coverTeaserSpot.x}%`,
                    top: `${coverTeaserSpot.y}%`,
                    width: `${coverTeaserSpot.w}%`,
                    height: `${coverTeaserSpot.h}%`,
                  }}
                >
                  <i className="corner tl" />
                  <i className="corner tr" />
                  <i className="corner bl" />
                  <i className="corner br" />
                  <span className="wp-pin">{coverTeaserSpot.id}</span>
                </span>
              </span>
              <span className="wp-meta">
                <strong>{coverSpotHover ? coverTeaserSpot.label : 'Try hovering here'}</strong>
                <small>{coverSpotHover ? coverTeaserSpot.line : `${coverFrame.title} · Cover Frame`}</small>
              </span>
            </button>
          </section>

          <footer className="welcome-foot">
            <div className="welcome-chapters">
              {CHAPTERS.slice(1).map((ch) => (
                <button
                  key={ch.id}
                  type="button"
                  onClick={() => enterChapter(ch.id)}
                >
                  <span>{ch.code}</span>
                  <strong>{ch.label}</strong>
                  <small>{pad(countForChapter(ch.id))}</small>
                </button>
              ))}
            </div>
            <span className="welcome-hint">Press Enter to start</span>
          </footer>
        </main>
      )}

      {/* ─── TOP HEADER ─── */}
      {view !== 'welcome' && (
      <header className="topbar">
        <button
          type="button"
          className="brand"
          onClick={() => {
            setLightbox(false);
            setActiveSpot(null);
            setView('welcome');
          }}
          title="Back to cover"
        >
          <span className="pulse" />
          <span className="brand-name">
            MADAN<span>.</span>GRAPHY
          </span>
          <span className="brand-sub">EVERY PIXEL HOLDS A MOMENT</span>
        </button>

        <nav className="chapter-tabs" aria-label="Chapters">
          {CHAPTERS.map((ch) => (
            <button
              key={ch.id}
              type="button"
              className={`ch-tab ${chapter === ch.id ? 'active' : ''}`}
              onClick={() => handleChapterChange(ch.id)}
            >
              <span className="ch-label">{ch.label}</span>
              <span className="ch-count">{pad(countForChapter(ch.id))}</span>
            </button>
          ))}
        </nav>
      </header>
      )}

      {/* ─── STAGE MODE ─── */}
      {view === 'stage' && (
        <main className="stage-layout">
          <div className="progress-line">
            <span style={{ width: `${progressPct}%` }} />
          </div>

          <section className="stage-grid" aria-live="polite">
            {/* Photo container dynamically locks to the EXACT upright ratio of the image */}
            <div
              className="photo-arena"
              onTouchStart={onTouchStart}
              onTouchEnd={onTouchEnd}
            >
              <div
                className={`photo-box ${current.orientation}`}
                style={{
                  aspectRatio: `${current.width} / ${current.height}`,
                  ['--ratio' as string]: current.ratio,
                }}
              >
                <div className="photo-media">
                  <img
                    key={current.file}
                    src={photoSrc(current.file)}
                    alt={`${current.title} — ${current.story}`}
                    className={isSelectiveBW ? 'is-bw' : ''}
                    style={{ filter: baseImageFilter }}
                    onClick={() => setLightbox(true)}
                  />
                  {spotClipObj && (
                    <img
                      src={photoSrc(current.file)}
                      alt=""
                      aria-hidden="true"
                      className={`spot-color-reveal ${isSelectiveBW ? 'visible' : ''}`}
                      style={{
                        filter: 'none',
                        clipPath: colorClipStyle,
                      }}
                    />
                  )}
                </div>
                <SpotOverlay
                  spots={current.spots}
                  activeSpot={activeSpot}
                  onSelect={setActiveSpot}
                />
                <button
                  type="button"
                  className="expand-btn"
                  onClick={() => setLightbox(true)}
                  aria-label="Open full-screen view"
                  title="Full screen (F)"
                >
                  ↗
                </button>
              </div>
              <div className="photo-meta-bar">
                <span>
                  {current.width} × {current.height}
                </span>
                <span className="sep">/</span>
                <span className="orient-badge">{current.orientation}</span>
                <span className="sep">/</span>
                <span>{current.tone}</span>
              </div>
            </div>

            {/* Editorial side panel */}
            <aside className="story-panel">
              <div className="story-top">
                <div className="kicker">
                  <span>{current.chapterLabel}</span>
                  <span className="counter">
                    {pad(safeIndex + 1)} / {pad(visibleFrames.length)}
                  </span>
                </div>
                <h1 className="story-title">{current.title}</h1>
                <p className="story-line">
                  {currentSpotObj ? currentSpotObj.line : current.story}
                </p>
              </div>

              {/* Inside-the-image micro-story index */}
              <div className="marks-list">
                <div className="marks-head">
                  <span>Inside this frame</span>
                  <span className="marks-hint">Hover or tap</span>
                </div>
                {current.spots.map((spot) => {
                  const isAct = activeSpot === spot.id;
                  return (
                    <button
                      key={spot.id}
                      type="button"
                      className={`mark-row ${isAct ? 'active' : ''}`}
                      onMouseEnter={() => {
                        setActiveSpot(spot.id);
                      }}
                      onMouseLeave={() => setActiveSpot(null)}
                      onClick={() => {
                        setActiveSpot(isAct ? null : spot.id);
                      }}
                    >
                      <span className="mark-num">{spot.id}</span>
                      <span className="mark-text">
                        <strong>{spot.label}</strong>
                        <small>{spot.line}</small>
                      </span>
                    </button>
                  );
                })}
              </div>

              <div className="story-actions">
                <div className="nav-pair">
                  <button type="button" onClick={goPrev} aria-label="Previous frame">
                    ← Prev
                  </button>
                  <button type="button" onClick={goNext} aria-label="Next frame">
                    Next →
                  </button>
                </div>
                <button
                  type="button"
                  className="inspect-btn"
                  onClick={() => setLightbox(true)}
                >
                  <span>Full Frame</span>
                  <b>↗</b>
                </button>
              </div>
            </aside>
          </section>

          {/* Orientation-aware filmstrip rail */}
          <footer className="rail-bar">
            <button type="button" className="rail-arrow" onClick={goPrev} aria-label="Previous">
              ‹
            </button>
            <div className="rail" ref={railRef}>
              {visibleFrames.map((frame, i) => (
                <button
                  key={frame.file}
                  type="button"
                  data-thumb={i}
                  className={`thumb ${frame.orientation} ${i === safeIndex ? 'active' : ''}`}
                  onClick={() => {
                    setActiveSpot(null);
                    setActiveIndex(i);
                  }}
                  title={`${pad(i + 1)} · ${frame.title} (${frame.orientation})`}
                >
                  <img
                    src={photoSrc(frame.file)}
                    alt={frame.title}
                    loading="lazy"
                  />
                  <span>{pad(i + 1)}</span>
                </button>
              ))}
            </div>
            <button type="button" className="rail-arrow" onClick={goNext} aria-label="Next">
              ›
            </button>
          </footer>
        </main>
      )}

      {/* ─── FULL-SCREEN LIGHTBOX ─── */}
      {lightbox && (
        <div
          className="lightbox"
          role="dialog"
          aria-modal="true"
          aria-label={current.title}
          onClick={(e) => {
            if (e.target === e.currentTarget) setLightbox(false);
          }}
        >
          <div className="lb-top">
            <div className="lb-title">
              <span>{pad(safeIndex + 1)} / {pad(visibleFrames.length)}</span>
              <strong>{current.title}</strong>
              <small>{current.orientation}</small>
            </div>
            <div className="lb-actions">
              <button
                type="button"
                className="lb-close"
                onClick={() => setLightbox(false)}
                aria-label="Close full screen"
              >
                Close ×
              </button>
            </div>
          </div>

          <div
            className="lb-stage"
            onTouchStart={onTouchStart}
            onTouchEnd={onTouchEnd}
          >
            <button type="button" className="lb-arrow prev" onClick={goPrev} aria-label="Previous">
              ‹
            </button>
            <div
              className={`photo-box lb-box ${current.orientation}`}
              style={{
                aspectRatio: `${current.width} / ${current.height}`,
                ['--ratio' as string]: current.ratio,
              }}
            >
              <div className="photo-media">
                <img
                  key={`lb-${current.file}`}
                  src={photoSrc(current.file)}
                  alt={current.title}
                  className={isSelectiveBW ? 'is-bw' : ''}
                  style={{ filter: baseImageFilter }}
                />
                {spotClipObj && (
                  <img
                    src={photoSrc(current.file)}
                    alt=""
                    aria-hidden="true"
                    className={`spot-color-reveal ${isSelectiveBW ? 'visible' : ''}`}
                    style={{
                      filter: 'none',
                      clipPath: colorClipStyle,
                    }}
                  />
                )}
              </div>
              <SpotOverlay
                spots={current.spots}
                activeSpot={activeSpot}
                onSelect={setActiveSpot}
              />
            </div>
            <button type="button" className="lb-arrow next" onClick={goNext} aria-label="Next">
              ›
            </button>
          </div>

          <div className="lb-foot">
            <p>{currentSpotObj ? `${currentSpotObj.id} · ${currentSpotObj.label} — ${currentSpotObj.line}` : current.story}</p>
            <span className="lb-keys">← → navigate · 1 2 3 marks · Esc close</span>
          </div>
        </div>
      )}

      <style>{`
        :root {
          --bg: #0b0c0a;
          --surface: #121410;
          --surface-2: #181a15;
          --ink: #f1efe7;
          --muted: #9a9b90;
          --line: rgba(241, 239, 231, 0.12);
          --line-strong: rgba(241, 239, 231, 0.24);
          --acid: #d6ff43;
          --font-sans: 'Inter', -apple-system, BlinkMacSystemFont, sans-serif;
          --font-serif: 'Instrument Serif', Georgia, serif;
          --font-mono: 'JetBrains Mono', ui-monospace, monospace;
        }

        *, *::before, *::after {
          box-sizing: border-box;
        }

        html, body, #root {
          margin: 0;
          padding: 0;
          width: 100%;
          min-height: 100%;
          background: var(--bg);
          color: var(--ink);
          font-family: var(--font-sans);
          -webkit-font-smoothing: antialiased;
        }

        img {
          image-orientation: from-image;
          display: block;
          user-select: none;
          -webkit-user-drag: none;
        }

        button {
          font: inherit;
          color: inherit;
          cursor: pointer;
          touch-action: manipulation;
          -webkit-tap-highlight-color: transparent;
        }

        .app {
          min-height: 100dvh;
          display: flex;
          flex-direction: column;
        }

        .app.mode-stage,
        .app.mode-welcome {
          height: 100dvh;
          overflow: hidden;
        }

        /* ─── WELCOME COVER ─── */
        .welcome-page {
          position: relative;
          height: 100dvh;
          width: 100%;
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          padding: 24px 32px;
          overflow: hidden;
          background: var(--bg);
        }

        .welcome-bg {
          position: absolute;
          inset: 0;
          z-index: 0;
          overflow: hidden;
        }

        .welcome-bg > img {
          position: absolute;
          inset: 0;
          width: 100%;
          height: 100%;
          object-fit: cover;
          filter: brightness(0.28) saturate(0.75) blur(14px);
          transform: scale(1.06);
          transition: filter 0.4s ease;
        }

        .welcome-bg > img.is-bw {
          filter: grayscale(1) brightness(0.2) blur(14px);
        }

        .welcome-bg > img.welcome-color-reveal {
          opacity: 0;
          filter: brightness(0.32) saturate(1.1) blur(10px);
          transition: opacity 0.3s ease;
        }

        .welcome-bg > img.welcome-color-reveal.visible {
          opacity: 0.9;
        }

        .welcome-scrim {
          position: absolute;
          inset: 0;
          background:
            radial-gradient(circle at 70% 45%, transparent 10%, rgba(11, 12, 10, 0.72) 72%),
            linear-gradient(180deg, rgba(11, 12, 10, 0.72) 0%, rgba(11, 12, 10, 0.35) 50%, rgba(11, 12, 10, 0.88) 100%);
        }

        .welcome-top,
        .welcome-body,
        .welcome-foot {
          position: relative;
          z-index: 2;
        }

        .welcome-top {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding-bottom: 14px;
          border-bottom: 1px solid rgba(241, 239, 231, 0.14);
        }

        .welcome-brand {
          display: flex;
          align-items: center;
          gap: 10px;
        }

        .welcome-issue {
          font-family: var(--font-mono);
          font-size: 10px;
          letter-spacing: 0.14em;
          color: var(--muted);
        }

        .welcome-body {
          display: grid;
          grid-template-columns: minmax(0, 1.05fr) minmax(0, 0.95fr);
          gap: 48px;
          align-items: center;
          max-width: 1360px;
          width: 100%;
          margin: 0 auto;
          animation: coverRise 0.7s cubic-bezier(0.2, 0.75, 0.2, 1);
        }

        @keyframes coverRise {
          from {
            opacity: 0;
            transform: translateY(16px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .welcome-kicker {
          display: inline-block;
          font-family: var(--font-mono);
          font-size: 10px;
          text-transform: uppercase;
          letter-spacing: 0.18em;
          color: var(--acid);
          margin-bottom: 18px;
        }

        .welcome-copy h1 {
          font-family: var(--font-serif);
          font-weight: 400;
          font-size: clamp(58px, 8vw, 118px);
          line-height: 0.88;
          letter-spacing: -0.025em;
          margin: 0 0 22px;
        }

        .welcome-copy h1 em {
          font-style: italic;
          color: var(--acid);
        }

        .welcome-copy p {
          max-width: 440px;
          font-size: 14px;
          line-height: 1.65;
          color: #d2d1c7;
          margin: 0 0 30px;
        }

        .welcome-ctas {
          display: flex;
          flex-wrap: wrap;
          gap: 12px;
        }

        .cta-primary {
          height: 46px;
          padding: 0 22px;
          border: 0;
          border-radius: 999px;
          background: var(--acid);
          color: #0b0c0a;
          font-family: var(--font-mono);
          font-size: 11px;
          font-weight: 500;
          text-transform: uppercase;
          letter-spacing: 0.1em;
          display: inline-flex;
          align-items: center;
          gap: 12px;
          transition: transform 0.2s, opacity 0.2s;
        }

        .cta-primary:hover {
          transform: translateY(-1px);
          opacity: 0.92;
        }

        .cta-primary b {
          font-size: 16px;
        }

        .welcome-preview {
          border: 0;
          background: none;
          padding: 0;
          text-align: left;
          width: 100%;
          max-width: 540px;
          justify-self: end;
          display: flex;
          flex-direction: column;
          gap: 10px;
        }

        .wp-img-wrap {
          position: relative;
          width: 100%;
          border-radius: 4px;
          overflow: hidden;
          box-shadow: 0 32px 90px rgba(0, 0, 0, 0.65);
          border: 1px solid rgba(241, 239, 231, 0.16);
          background: #141512;
        }

        .wp-img-wrap > img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          transition: filter 0.32s ease, transform 0.6s cubic-bezier(0.2, 0.75, 0.2, 1);
        }

        .wp-img-wrap > img.is-bw {
          filter: grayscale(1) contrast(1.08) brightness(0.76);
        }

        .wp-img-wrap > img.wp-color {
          position: absolute;
          inset: 0;
          opacity: 0;
          transition: opacity 0.22s ease;
          pointer-events: none;
        }

        .wp-img-wrap > img.wp-color.visible {
          opacity: 1;
        }

        .wp-reticle {
          position: absolute;
          border: 1px solid rgba(255, 255, 255, 0.3);
          transition: border-color 0.22s ease;
        }

        .welcome-preview.active .wp-reticle {
          border-color: rgba(214, 255, 67, 0.9);
        }

        .wp-reticle .corner {
          position: absolute;
          width: 10px;
          height: 10px;
        }

        .welcome-preview.active .wp-reticle .corner {
          border-color: var(--acid);
        }

        .wp-pin {
          position: absolute;
          top: 5px;
          left: 5px;
          font-family: var(--font-mono);
          font-size: 9px;
          padding: 3px 5px;
          background: rgba(11, 12, 10, 0.85);
          border: 1px solid rgba(255, 255, 255, 0.4);
          color: #fff;
        }

        .welcome-preview.active .wp-pin {
          background: var(--acid);
          color: #0b0c0a;
          border-color: var(--acid);
        }

        .wp-meta {
          display: flex;
          justify-content: space-between;
          align-items: baseline;
          gap: 12px;
          padding-top: 6px;
          border-top: 1px solid rgba(241, 239, 231, 0.18);
        }

        .wp-meta strong {
          font-family: var(--font-mono);
          font-size: 10px;
          text-transform: uppercase;
          letter-spacing: 0.1em;
          color: var(--acid);
        }

        .wp-meta small {
          font-size: 11px;
          color: #c8c8be;
          text-align: right;
        }

        .welcome-foot {
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 16px;
          padding-top: 14px;
          border-top: 1px solid rgba(241, 239, 231, 0.14);
        }

        .welcome-chapters {
          display: flex;
          flex-wrap: wrap;
          gap: 20px;
        }

        .welcome-chapters button {
          border: 0;
          background: none;
          padding: 0;
          display: inline-flex;
          align-items: baseline;
          gap: 7px;
          color: #cfcfc5;
          transition: color 0.2s;
        }

        .welcome-chapters button:hover {
          color: var(--acid);
        }

        .welcome-chapters span,
        .welcome-chapters small {
          font-family: var(--font-mono);
          font-size: 10px;
          opacity: 0.7;
        }

        .welcome-chapters strong {
          font-size: 12px;
          font-weight: 500;
        }

        .welcome-hint {
          font-family: var(--font-mono);
          font-size: 10px;
          color: var(--muted);
          letter-spacing: 0.08em;
          white-space: nowrap;
        }

        /* ─── TOPBAR ─── */
        .topbar {
          height: 60px;
          flex-shrink: 0;
          display: grid;
          grid-template-columns: auto minmax(0, 1fr);
          align-items: center;
          gap: 16px;
          padding: 0 20px;
          border-bottom: 1px solid var(--line);
          background: rgba(11, 12, 10, 0.92);
          backdrop-filter: blur(14px);
          position: sticky;
          top: 0;
          z-index: 40;
        }

        .brand {
          border: 0;
          background: none;
          padding: 0;
          display: flex;
          align-items: center;
          gap: 10px;
          white-space: nowrap;
        }

        .pulse {
          width: 8px;
          height: 8px;
          border-radius: 50%;
          background: var(--acid);
          box-shadow: 0 0 14px rgba(214, 255, 67, 0.7);
        }

        .brand-name {
          font-size: 13px;
          font-weight: 600;
          letter-spacing: 0.14em;
        }

        .brand-name span {
          color: var(--acid);
        }

        .brand-sub {
          font-family: var(--font-mono);
          font-size: 10px;
          color: var(--muted);
          letter-spacing: 0.08em;
          border-left: 1px solid var(--line);
          padding-left: 10px;
        }

        .chapter-tabs {
          display: flex;
          align-items: center;
          justify-content: flex-end;
          gap: 4px;
          overflow-x: auto;
          scrollbar-width: none;
        }

        .chapter-tabs::-webkit-scrollbar {
          display: none;
        }

        .ch-tab {
          border: 1px solid transparent;
          background: transparent;
          padding: 6px 10px;
          border-radius: 999px;
          display: flex;
          align-items: center;
          gap: 6px;
          font-size: 11px;
          color: var(--muted);
          white-space: nowrap;
          transition: color 0.2s, border-color 0.2s, background 0.2s;
        }

        .ch-tab:hover {
          color: var(--ink);
        }

        .ch-tab.active {
          color: var(--ink);
          background: var(--surface-2);
          border-color: var(--line-strong);
        }

        .ch-count {
          font-family: var(--font-mono);
          font-size: 10px;
          opacity: 0.6;
        }

        .controls {
          display: flex;
          align-items: center;
          gap: 6px;
          white-space: nowrap;
        }

        .pill {
          height: 30px;
          padding: 0 11px;
          border-radius: 999px;
          border: 1px solid var(--line-strong);
          background: transparent;
          color: var(--ink);
          font-family: var(--font-mono);
          font-size: 10px;
          letter-spacing: 0.06em;
          text-transform: uppercase;
          display: inline-flex;
          align-items: center;
          gap: 6px;
          transition: background 0.2s, border-color 0.2s, color 0.2s;
        }

        .pill:hover {
          border-color: rgba(241, 239, 231, 0.45);
        }

        .pill.on {
          border-color: rgba(214, 255, 67, 0.55);
          background: rgba(214, 255, 67, 0.08);
          color: var(--acid);
        }

        .dot-ind {
          width: 6px;
          height: 6px;
          border-radius: 50%;
          background: currentColor;
          opacity: 0.85;
        }

        /* ─── STAGE LAYOUT ─── */
        .stage-layout {
          flex: 1;
          min-height: 0;
          display: flex;
          flex-direction: column;
          position: relative;
        }

        .progress-line {
          height: 2px;
          width: 100%;
          background: rgba(241, 239, 231, 0.06);
          flex-shrink: 0;
        }

        .progress-line span {
          display: block;
          height: 100%;
          background: var(--acid);
          transition: width 0.35s cubic-bezier(0.2, 0.8, 0.2, 1);
        }

        .stage-grid {
          flex: 1;
          min-height: 0;
          display: grid;
          grid-template-columns: minmax(0, 1fr) 360px;
          gap: 0;
        }

        .photo-arena {
          min-width: 0;
          min-height: 0;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          padding: 20px 28px 12px;
          position: relative;
          background:
            radial-gradient(circle at 50% 45%, rgba(255, 255, 255, 0.025), transparent 65%),
            var(--bg);
        }

        /* Crucial: .photo-box matches the exact upright aspect ratio of the photo deterministically! */
        .photo-box {
          position: relative;
          --max-h: calc(100dvh - 226px);
          width: min(100%, calc(var(--max-h) * var(--ratio, 1.333)));
          height: auto;
          overflow: visible;
        }

        .photo-media {
          position: absolute;
          inset: 0;
          overflow: hidden;
          border-radius: 3px;
          box-shadow: 0 28px 80px rgba(0, 0, 0, 0.6);
          background: #141512;
        }

        .photo-media > img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          cursor: zoom-in;
          transition: filter 0.32s ease;
          animation: imgFade 0.45s cubic-bezier(0.2, 0.75, 0.2, 1);
        }

        .photo-media > img.spot-color-reveal {
          position: absolute;
          inset: 0;
          pointer-events: none;
          cursor: default;
          opacity: 0;
          animation: none;
          transition: opacity 0.22s ease, clip-path 0.28s cubic-bezier(0.2, 0.8, 0.2, 1);
          z-index: 2;
        }

        .photo-media > img.spot-color-reveal.visible {
          opacity: 1;
        }

        @keyframes imgFade {
          from {
            opacity: 0.25;
            transform: scale(1.015);
          }
          to {
            opacity: 1;
            transform: scale(1);
          }
        }

        .expand-btn {
          position: absolute;
          top: 10px;
          right: 10px;
          z-index: 6;
          width: 30px;
          height: 30px;
          border-radius: 50%;
          border: 1px solid rgba(255, 255, 255, 0.28);
          background: rgba(11, 12, 10, 0.6);
          backdrop-filter: blur(8px);
          color: #fff;
          font-size: 13px;
          display: grid;
          place-items: center;
          opacity: 0;
          transition: opacity 0.2s, background 0.2s;
        }

        .photo-box:hover .expand-btn {
          opacity: 1;
        }

        .expand-btn:hover {
          background: var(--acid);
          border-color: var(--acid);
          color: #0b0c0a;
        }

        /* ─── FOCUS RETICLES (SQUARES + LEADER LINES) ─── */
        .spots-layer {
          position: absolute;
          inset: 0;
          z-index: 4;
          pointer-events: none;
        }

        .spot {
          position: absolute;
          border: 1px solid rgba(255, 255, 255, 0.18);
          background: transparent;
          padding: 0;
          pointer-events: auto;
          transition: border-color 0.25s, box-shadow 0.3s, opacity 0.25s;
        }

        .spot.dimmed {
          opacity: 0.35;
        }

        .spot.active {
          border-color: rgba(214, 255, 67, 0.9);
          z-index: 5;
        }

        .corner {
          position: absolute;
          width: 9px;
          height: 9px;
          border-color: rgba(255, 255, 255, 0.78);
          border-style: solid;
          border-width: 0;
          transition: border-color 0.2s, transform 0.2s;
        }

        .spot.active .corner {
          border-color: var(--acid);
        }

        .corner.tl { top: -1px; left: -1px; border-top-width: 2px; border-left-width: 2px; }
        .corner.tr { top: -1px; right: -1px; border-top-width: 2px; border-right-width: 2px; }
        .corner.bl { bottom: -1px; left: -1px; border-bottom-width: 2px; border-left-width: 2px; }
        .corner.br { bottom: -1px; right: -1px; border-bottom-width: 2px; border-right-width: 2px; }

        .spot-pin {
          position: absolute;
          top: 5px;
          left: 5px;
          font-family: var(--font-mono);
          font-size: 9px;
          font-weight: 500;
          line-height: 1;
          padding: 3px 5px;
          background: rgba(11, 12, 10, 0.82);
          border: 1px solid rgba(255, 255, 255, 0.38);
          color: #fff;
          backdrop-filter: blur(6px);
          transition: background 0.2s, color 0.2s, border-color 0.2s;
        }

        .spot.active .spot-pin {
          background: var(--acid);
          color: #0b0c0a;
          border-color: var(--acid);
        }

        .spot-note {
          position: absolute;
          display: flex;
          align-items: center;
          pointer-events: none;
          opacity: 0;
          transition: opacity 0.22s ease, transform 0.22s ease;
          z-index: 8;
        }

        .spot.active .spot-note {
          opacity: 1;
        }

        .leader {
          display: block;
          background: var(--acid);
          flex-shrink: 0;
        }

        .note-card {
          display: flex;
          flex-direction: column;
          gap: 3px;
          width: 196px;
          padding: 8px 10px;
          text-align: left;
          background: rgba(11, 12, 10, 0.9);
          border: 1px solid rgba(214, 255, 67, 0.65);
          backdrop-filter: blur(10px);
          box-shadow: 0 10px 30px rgba(0, 0, 0, 0.55);
        }

        .note-card strong {
          font-family: var(--font-mono);
          font-size: 9px;
          text-transform: uppercase;
          letter-spacing: 0.1em;
          color: var(--acid);
        }

        .note-card span {
          font-size: 11px;
          line-height: 1.4;
          color: var(--ink);
        }

        .spot-note.align-right {
          left: calc(100% + 1px);
          top: 50%;
          transform: translateY(-50%);
        }
        .spot-note.align-right .leader { width: 22px; height: 1px; }

        .spot-note.align-left {
          right: calc(100% + 1px);
          top: 50%;
          transform: translateY(-50%);
          flex-direction: row-reverse;
        }
        .spot-note.align-left .leader { width: 22px; height: 1px; }

        .spot-note.align-bottom {
          top: calc(100% + 1px);
          left: 50%;
          transform: translateX(-50%);
          flex-direction: column;
        }
        .spot-note.align-bottom .leader { width: 1px; height: 18px; }

        .spot-note.align-top {
          bottom: calc(100% + 1px);
          left: 50%;
          transform: translateX(-50%);
          flex-direction: column-reverse;
        }
        .spot-note.align-top .leader { width: 1px; height: 18px; }

        .photo-meta-bar {
          margin-top: 10px;
          display: flex;
          align-items: center;
          gap: 8px;
          font-family: var(--font-mono);
          font-size: 10px;
          color: var(--muted);
          letter-spacing: 0.06em;
          text-transform: uppercase;
        }

        .photo-meta-bar .sep {
          opacity: 0.35;
        }

        .orient-badge {
          color: var(--ink);
          border: 1px solid var(--line-strong);
          padding: 1px 6px;
          border-radius: 3px;
          font-size: 9px;
        }

        /* ─── STORY SIDE PANEL ─── */
        .story-panel {
          border-left: 1px solid var(--line);
          background: var(--surface);
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          padding: 24px 24px 20px;
          min-height: 0;
          overflow-y: auto;
        }

        .kicker {
          display: flex;
          justify-content: space-between;
          align-items: center;
          font-family: var(--font-mono);
          font-size: 10px;
          text-transform: uppercase;
          letter-spacing: 0.12em;
          color: var(--muted);
        }

        .counter {
          color: var(--acid);
        }

        .story-title {
          font-family: var(--font-serif);
          font-weight: 400;
          font-size: clamp(34px, 3.2vw, 48px);
          line-height: 0.94;
          letter-spacing: -0.02em;
          margin: 12px 0 10px;
        }

        .story-line {
          font-size: 12.5px;
          line-height: 1.55;
          color: #c8c8be;
          margin: 0;
          min-height: 36px;
        }

        .marks-list {
          margin: 14px 0;
          border-top: 1px solid var(--line);
          padding-top: 10px;
          display: flex;
          flex-direction: column;
          gap: 5px;
        }

        .marks-head {
          display: flex;
          justify-content: space-between;
          font-family: var(--font-mono);
          font-size: 9px;
          text-transform: uppercase;
          letter-spacing: 0.12em;
          color: var(--muted);
          margin-bottom: 2px;
        }

        .marks-hint {
          opacity: 0.65;
        }

        .mark-row {
          border: 1px solid var(--line);
          background: rgba(255, 255, 255, 0.015);
          padding: 8px 10px;
          border-radius: 3px;
          text-align: left;
          display: grid;
          grid-template-columns: 22px 1fr;
          gap: 8px;
          align-items: start;
          transition: border-color 0.2s, background 0.2s;
        }

        .mark-row:hover,
        .mark-row.active {
          border-color: rgba(214, 255, 67, 0.65);
          background: rgba(214, 255, 67, 0.06);
        }

        .mark-num {
          font-family: var(--font-mono);
          font-size: 10px;
          color: var(--acid);
          padding-top: 2px;
        }

        .mark-text {
          display: flex;
          flex-direction: column;
          gap: 2px;
        }

        .mark-text strong {
          font-size: 11px;
          font-weight: 500;
          letter-spacing: 0.02em;
          color: var(--ink);
        }

        .mark-text small {
          font-size: 11px;
          line-height: 1.45;
          color: var(--muted);
        }

        .story-actions {
          display: flex;
          flex-direction: column;
          gap: 8px;
          padding-top: 12px;
          border-top: 1px solid var(--line);
        }

        .nav-pair {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 8px;
        }

        .nav-pair button {
          height: 36px;
          border: 1px solid var(--line-strong);
          background: transparent;
          border-radius: 3px;
          font-family: var(--font-mono);
          font-size: 10px;
          text-transform: uppercase;
          letter-spacing: 0.08em;
          transition: border-color 0.2s, background 0.2s;
        }

        .nav-pair button:hover {
          background: var(--surface-2);
          border-color: rgba(241, 239, 231, 0.45);
        }

        .inspect-btn {
          height: 40px;
          border: 0;
          background: var(--acid);
          color: #0b0c0a;
          border-radius: 3px;
          padding: 0 14px;
          display: flex;
          align-items: center;
          justify-content: space-between;
          font-family: var(--font-mono);
          font-size: 10px;
          font-weight: 500;
          text-transform: uppercase;
          letter-spacing: 0.1em;
          transition: opacity 0.2s;
        }

        .inspect-btn:hover {
          opacity: 0.9;
        }

        .inspect-btn b {
          font-size: 14px;
        }

        /* ─── FILMSTRIP RAIL ─── */
        .rail-bar {
          height: 100px;
          flex-shrink: 0;
          border-top: 1px solid var(--line);
          background: var(--bg);
          display: grid;
          grid-template-columns: 44px minmax(0, 1fr) 44px;
          align-items: center;
        }

        .rail-arrow {
          height: 100%;
          border: 0;
          background: transparent;
          font-size: 26px;
          color: var(--muted);
          transition: color 0.2s, background 0.2s;
        }

        .rail-arrow:hover {
          color: var(--acid);
          background: var(--surface);
        }

        .rail {
          display: flex;
          align-items: center;
          gap: 8px;
          height: 100%;
          padding: 12px 6px;
          overflow-x: auto;
          scrollbar-width: none;
        }

        .rail::-webkit-scrollbar {
          display: none;
        }

        .thumb {
          height: 74px;
          flex-shrink: 0;
          border: 1px solid transparent;
          padding: 0;
          background: #1a1b17;
          position: relative;
          overflow: hidden;
          border-radius: 2px;
          opacity: 0.48;
          transition: opacity 0.2s, transform 0.25s, border-color 0.2s;
        }

        .thumb.landscape { width: 112px; }
        .thumb.portrait { width: 58px; }
        .thumb.square { width: 74px; }

        .thumb:hover {
          opacity: 0.85;
        }

        .thumb.active {
          opacity: 1;
          border-color: var(--acid);
          transform: translateY(-2px);
        }

        .thumb img {
          width: 100%;
          height: 100%;
          object-fit: cover;
        }

        .thumb span {
          position: absolute;
          left: 4px;
          bottom: 4px;
          font-family: var(--font-mono);
          font-size: 8px;
          line-height: 1;
          padding: 2px 4px;
          background: rgba(11, 12, 10, 0.82);
          color: var(--ink);
        }

        .thumb.active span {
          background: var(--acid);
          color: #0b0c0a;
        }

        /* ─── LIGHTBOX ─── */
        .lightbox {
          position: fixed;
          inset: 0;
          z-index: 100;
          background: rgba(8, 9, 7, 0.96);
          backdrop-filter: blur(18px);
          display: flex;
          flex-direction: column;
          padding: 16px 22px;
        }

        .lb-top {
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 16px;
          flex-shrink: 0;
        }

        .lb-title {
          display: flex;
          align-items: baseline;
          gap: 12px;
          min-width: 0;
        }

        .lb-title span {
          font-family: var(--font-mono);
          font-size: 10px;
          color: var(--acid);
        }

        .lb-title strong {
          font-family: var(--font-serif);
          font-weight: 400;
          font-size: 24px;
        }

        .lb-title small {
          font-family: var(--font-mono);
          font-size: 9px;
          text-transform: uppercase;
          color: var(--muted);
        }

        .lb-actions {
          display: flex;
          align-items: center;
          gap: 8px;
        }

        .lb-close {
          height: 30px;
          padding: 0 12px;
          border: 1px solid var(--line-strong);
          background: transparent;
          border-radius: 999px;
          font-family: var(--font-mono);
          font-size: 10px;
          text-transform: uppercase;
          letter-spacing: 0.08em;
        }

        .lb-close:hover {
          background: var(--ink);
          color: #0b0c0a;
        }

        .lb-stage {
          flex: 1;
          min-height: 0;
          display: grid;
          grid-template-columns: 48px minmax(0, 1fr) 48px;
          align-items: center;
          justify-items: center;
          gap: 12px;
          padding: 16px 0;
        }

        .lb-box {
          --max-h: calc(100dvh - 140px);
          width: min(100%, calc(var(--max-h) * var(--ratio, 1.333)));
        }

        .lb-arrow {
          width: 44px;
          height: 44px;
          border-radius: 50%;
          border: 1px solid var(--line-strong);
          background: rgba(255, 255, 255, 0.03);
          font-size: 26px;
          display: grid;
          place-items: center;
          transition: background 0.2s, color 0.2s;
        }

        .lb-arrow:hover {
          background: var(--acid);
          color: #0b0c0a;
          border-color: var(--acid);
        }

        .lb-foot {
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 16px;
          border-top: 1px solid var(--line);
          padding-top: 12px;
          flex-shrink: 0;
        }

        .lb-foot p {
          margin: 0;
          font-size: 12.5px;
          color: #d4d3ca;
        }

        .lb-keys {
          font-family: var(--font-mono);
          font-size: 10px;
          color: var(--muted);
          white-space: nowrap;
        }

        /* ─── RESPONSIVE ─── */
        @media (max-width: 1080px) {
          .brand-sub { display: none; }
          .stage-grid {
            grid-template-columns: minmax(0, 1fr) 300px;
          }
          .story-panel {
            padding: 18px;
          }
          .note-card {
            width: 168px;
          }
        }

        @media (max-width: 820px) {
          /* Lock both Welcome and Stage to one crisp mobile screen — zero unnecessary scroll */
          .app.mode-stage,
          .app.mode-welcome {
            height: 100dvh;
            max-height: 100dvh;
            overflow: hidden;
            overscroll-behavior: none;
          }
          .welcome-page {
            height: 100dvh;
            padding: 14px 16px calc(14px + env(safe-area-inset-bottom, 0px));
            gap: 12px;
            justify-content: space-between;
            overflow: hidden;
          }
          .welcome-top {
            padding-bottom: 10px;
          }
          .welcome-issue {
            font-size: 9px;
          }
          .welcome-body {
            grid-template-columns: 1fr;
            gap: 16px;
            margin: auto 0;
          }
          .welcome-kicker {
            margin-bottom: 8px;
          }
          .welcome-copy h1 {
            font-size: clamp(42px, 12vw, 58px);
            margin: 0 0 10px;
          }
          .welcome-copy p {
            font-size: 12.5px;
            line-height: 1.5;
            margin: 0 0 16px;
          }
          .cta-primary {
            height: 42px;
            padding: 0 20px;
          }
          .welcome-preview {
            justify-self: stretch;
            max-width: none;
            gap: 6px;
          }
          .wp-img-wrap {
            max-height: 28dvh;
          }
          .wp-meta small {
            display: none;
          }
          .welcome-foot {
            padding-top: 10px;
          }
          .welcome-hint {
            display: none;
          }
          .welcome-chapters {
            gap: 8px 14px;
            flex-wrap: nowrap;
            overflow-x: auto;
            scrollbar-width: none;
            width: 100%;
          }
          .welcome-chapters::-webkit-scrollbar {
            display: none;
          }
          .welcome-chapters button {
            white-space: nowrap;
            flex-shrink: 0;
          }

          /* Stage header */
          .topbar {
            height: auto;
            padding: 9px 12px 7px;
            grid-template-columns: 1fr;
            gap: 6px;
          }
          .brand-name {
            font-size: 12px;
          }
          .chapter-tabs {
            justify-content: flex-start;
            gap: 2px;
            -webkit-overflow-scrolling: touch;
          }
          .ch-tab {
            padding: 4px 9px;
            font-size: 10.5px;
          }
          .hide-sm {
            display: none;
          }

          /* Full-height flex column — photo, compact story & mark chips, sticky rail */
          .stage-layout {
            flex: 1;
            min-height: 0;
            overflow: hidden;
          }
          .stage-grid {
            flex: 1;
            min-height: 0;
            display: flex;
            flex-direction: column;
            overflow: hidden;
          }
          .photo-arena {
            flex: 1;
            min-height: 0;
            padding: 10px 12px 4px;
            touch-action: pan-y;
          }
          .photo-box {
            --max-h: 46dvh;
            width: min(100%, calc(var(--max-h) * var(--ratio, 1.333)));
            height: auto;
            max-height: 100%;
          }
          .photo-meta-bar {
            margin-top: 6px;
            font-size: 9px;
            gap: 6px;
          }
          .expand-btn {
            opacity: 0.9;
            width: 28px;
            height: 28px;
          }

          /* Compact single-screen story bar + horizontal mark chips */
          .story-panel {
            flex-shrink: 0;
            border-left: 0;
            border-top: 1px solid var(--line);
            padding: 10px 12px 10px;
            gap: 8px;
            justify-content: flex-start;
            overflow: visible;
          }
          .kicker {
            font-size: 9px;
          }
          .story-title {
            font-size: 26px;
            line-height: 0.98;
            margin: 4px 0 4px;
          }
          .story-line {
            font-size: 12px;
            line-height: 1.4;
            min-height: 34px;
            display: -webkit-box;
            -webkit-line-clamp: 2;
            -webkit-box-orient: vertical;
            overflow: hidden;
          }
          .marks-list {
            margin: 8px 0 0;
            padding-top: 8px;
            border-top: 1px solid var(--line);
            flex-direction: row;
            gap: 6px;
            overflow-x: auto;
            scrollbar-width: none;
            -webkit-overflow-scrolling: touch;
          }
          .marks-list::-webkit-scrollbar {
            display: none;
          }
          .marks-head {
            display: none;
          }
          .mark-row {
            flex: 0 0 auto;
            display: inline-flex;
            align-items: center;
            gap: 6px;
            padding: 7px 11px;
            border-radius: 999px;
            white-space: nowrap;
          }
          .mark-num {
            padding-top: 0;
            font-size: 9.5px;
          }
          .mark-text strong {
            font-size: 11px;
          }
          .mark-text small {
            display: none;
          }
          .story-actions {
            display: none;
          }

          /* Slim pinned bottom thumbnail rail */
          .rail-bar {
            height: calc(68px + env(safe-area-inset-bottom, 0px));
            padding-bottom: env(safe-area-inset-bottom, 0px);
            grid-template-columns: 32px minmax(0, 1fr) 32px;
          }
          .rail-arrow {
            font-size: 20px;
          }
          .rail {
            padding: 8px 4px;
            gap: 6px;
            -webkit-overflow-scrolling: touch;
          }
          .thumb {
            height: 50px;
          }
          .thumb.landscape { width: 74px; }
          .thumb.portrait { width: 40px; }
          .thumb.square { width: 50px; }
          .thumb span {
            font-size: 7px;
            padding: 1px 3px;
          }

          /* Hide floating desktop leader notes on phone */
          .spot-note {
            display: none;
          }
          .spot-pin {
            font-size: 8px;
            padding: 2px 4px;
            top: 3px;
            left: 3px;
          }

          /* Lightbox mobile polish */
          .lightbox {
            padding: 12px 12px calc(12px + env(safe-area-inset-bottom, 0px));
          }
          .lb-title strong {
            font-size: 19px;
          }
          .lb-title small {
            display: none;
          }
          .lb-keys {
            display: none;
          }
          .lb-stage {
            grid-template-columns: 28px minmax(0, 1fr) 28px;
            padding: 8px 0;
            gap: 6px;
            touch-action: pan-y;
          }
          .lb-arrow {
            width: 28px;
            height: 28px;
            font-size: 18px;
          }
          .lb-foot p {
            font-size: 12px;
            line-height: 1.45;
          }
        }
      `}</style>
    </div>
  );
};

export default Experience;
