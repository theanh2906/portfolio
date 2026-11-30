import { Component, lazy, Suspense, useCallback, useEffect, useRef, useState, useSyncExternalStore } from 'react';
import type { ReactNode } from 'react';
import { MousePointer2, Pause, Play } from 'lucide-react';

const ArchitectureScene = lazy(() => import('./ArchitectureScene'));
const motionQuery = '(prefers-reduced-motion: reduce)';
const subscribeToMotion = (callback: () => void) => {
  const media = window.matchMedia(motionQuery);
  media.addEventListener('change', callback);
  return () => media.removeEventListener('change', callback);
};
const getReducedMotion = () => window.matchMedia(motionQuery).matches;

class SceneBoundary extends Component<{ children: ReactNode; fallback: ReactNode; onError: () => void }, { failed: boolean }> {
  state = { failed: false };
  static getDerivedStateFromError() { return { failed: true }; }
  componentDidCatch() { this.props.onError(); }
  render() { return this.state.failed ? this.props.fallback : this.props.children; }
}

export function ArchitectureHero() {
  const root = useRef<HTMLDivElement>(null);
  const reducedMotion = useSyncExternalStore(subscribeToMotion, getReducedMotion, () => true);
  const [paused, setPaused] = useState(false);
  const [visible, setVisible] = useState(true);
  const [ready, setReady] = useState(false);
  const [failed, setFailed] = useState(false);
  const onReady = useCallback(() => setReady(true), []);
  const onError = useCallback(() => setFailed(true), []);

  useEffect(() => {
    const element = root.current;
    const observer = new IntersectionObserver(([entry]) => {
      setVisible(entry.isIntersecting && document.visibilityState === 'visible');
    }, { rootMargin: '80px' });
    if (element) observer.observe(element);
    const updateVisibility = () => {
      const rect = element?.getBoundingClientRect();
      setVisible(document.visibilityState === 'visible' && !!rect && rect.bottom > -80 && rect.top < window.innerHeight + 80);
    };
    document.addEventListener('visibilitychange', updateVisibility);
    return () => {
      observer.disconnect();
      document.removeEventListener('visibilitychange', updateVisibility);
    };
  }, []);

  const fallback = <img className="architecture-poster" src="/images/systems/architecture-poster.webp"
    alt="An exploded assembly of emerald glass, dark service modules and brushed silver panels" width="662" height="592" />;

  return (
    <div ref={root} className="architecture-visual" data-scene-status={failed ? 'fallback' : ready ? 'ready' : 'loading'}>
      <div className="scene-canvas" role="img" aria-label="Interactive 3D assembly of glass and metal system modules">
        <SceneBoundary fallback={fallback} onError={onError}>
          {failed ? fallback : <Suspense fallback={<div className="scene-loading" role="status">Preparing the architecture…</div>}>
            <ArchitectureScene reducedMotion={reducedMotion || paused} active={visible} onReady={onReady} onError={onError} />
          </Suspense>}
        </SceneBoundary>
      </div>
      <div className="scene-annotation" aria-hidden="true"><span>Systems</span><span>Products</span><span>People</span></div>
      {ready && !failed && !paused && !reducedMotion && <p className="scene-hint"><MousePointer2 size={16} aria-hidden="true" />Move to explore</p>}
      {ready && !failed && <button className="motion-toggle" onClick={() => setPaused(value => !value)}
        aria-label={reducedMotion ? 'Scene motion disabled by your system preference' : paused ? 'Enable scene motion' : 'Pause scene motion'}
        aria-pressed={!paused && !reducedMotion} disabled={reducedMotion}
        title={reducedMotion ? 'Motion follows your reduced-motion preference' : undefined}>
        {paused || reducedMotion ? <Play size={13} aria-hidden="true" /> : <Pause size={13} aria-hidden="true" />}<span>Motion {paused || reducedMotion ? 'off' : 'on'}</span>
      </button>}
    </div>
  );
}
