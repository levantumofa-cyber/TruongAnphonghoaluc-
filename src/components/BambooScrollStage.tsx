import {
  createContext,
  useContext,
  useLayoutEffect,
  useRef,
  type MutableRefObject,
  type ReactNode,
} from 'react';
import { ancientSfx, BAMBOO_SCROLL_TIMINGS } from '../utils/ancientSound';

export type BambooRollPhase = 'idle' | 'rolling-in' | 'coiled' | 'unrolling-out';

interface BambooScrollStageProps {
  phase: BambooRollPhase;
  /** Must contain exactly one <BambooScrollSheet>; anything else is drawn on the desk. */
  children: ReactNode;
  /** Extra classes for the outer viewport (size, border, radius, aspect…). */
  className?: string;
  /** Width of one bamboo slip (竹简) in CSS px. */
  slatWidth?: number;
}

interface SheetContextValue {
  phase: BambooRollPhase;
  slatWidth: number;
  bodyRef: MutableRefObject<HTMLDivElement | null>;
  seamsRef: MutableRefObject<HTMLDivElement | null>;
  liftRef: MutableRefObject<HTMLDivElement | null>;
}

const SheetContext = createContext<SheetContextValue | null>(null);

interface BambooScrollSheetProps {
  children: ReactNode;
  className?: string;
  'data-testid'?: string;
}

/** The bamboo-slip sheet that carries the page content inside a <BambooScrollStage>. */
export function BambooScrollSheet({ children, className = '', ...rest }: BambooScrollSheetProps) {
  const ctx = useContext(SheetContext);
  if (!ctx) {
    return <div className={`ta-scroll-body ${className}`}>{children}</div>;
  }
  return (
    <div
      ref={ctx.bodyRef}
      data-testid={rest['data-testid']}
      data-roll-state={ctx.phase}
      className={`ta-scroll-body ${className}`}
    >
      {children}
      <div
        ref={ctx.seamsRef}
        aria-hidden="true"
        className="ta-slip-seams"
        style={{ ['--slip-w' as string]: `${ctx.slatWidth}px` }}
      />
      <div ref={ctx.liftRef} aria-hidden="true" className="ta-slip-lift" />
    </div>
  );
}

/** Max slips that can be visible on the outer face of the roll at once. */
const STRIPE_POOL = 30;
const HALF_PI = Math.PI / 2;

function hash01(n: number): number {
  const x = Math.sin(n * 127.1 + 311.7) * 43758.5453;
  return x - Math.floor(x);
}

function easeInOutSine(t: number): number {
  return -(Math.cos(Math.PI * t) - 1) / 2;
}

function easeInOutCubic(t: number): number {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
}

function prefersReducedMotion(): boolean {
  return (
    typeof window !== 'undefined' &&
    typeof window.matchMedia === 'function' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches
  );
}

/**
 * Realistic 竹简 (bamboo-slip scroll) transition.
 *
 * The page is printed on vertical bamboo slips bound by two cinnabar cords. Rolling in,
 * a cylinder starts at the left edge and travels right, winding the slips one by one
 * (its radius grows like a real spiral, the slips rotate across its face with proper
 * cylindrical foreshortening and lighting, and each slip clicks as it is picked up).
 * Unrolling, the full roll travels back to the left and lays the new page down.
 *
 * Everything per-frame is written straight to the DOM from requestAnimationFrame,
 * so React does not re-render during the animation.
 */
export default function BambooScrollStage({
  phase,
  children,
  className = '',
  slatWidth = 18,
}: BambooScrollStageProps) {
  const viewportRef = useRef<HTMLDivElement>(null);
  const bodyRef = useRef<HTMLDivElement>(null);
  const seamsRef = useRef<HTMLDivElement>(null);
  const liftRef = useRef<HTMLDivElement>(null);
  const rollRef = useRef<HTMLDivElement>(null);
  const stripeRefs = useRef<Array<HTMLDivElement | null>>([]);
  const rafRef = useRef<number | null>(null);
  const lastTickSlatRef = useRef<number>(-1);
  const lastTickTimeRef = useRef<number>(0);

  useLayoutEffect(() => {
    const viewport = viewportRef.current;
    const body = bodyRef.current;
    const seams = seamsRef.current;
    const lift = liftRef.current;
    const roll = rollRef.current;
    if (!viewport || !body || !seams || !lift || !roll) return;

    if (rafRef.current !== null) {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }

    const reduced = prefersReducedMotion();

    const resetToIdle = () => {
      body.style.clipPath = '';
      body.style.opacity = '';
      body.style.transition = '';
      seams.style.opacity = '0';
      lift.style.opacity = '0';
      roll.style.opacity = '0';
      roll.style.visibility = 'hidden';
    };

    if (phase === 'idle') {
      resetToIdle();
      return;
    }

    if (reduced) {
      // Gentle cross-fade for users who asked the OS for less motion.
      roll.style.visibility = 'hidden';
      seams.style.opacity = '0';
      lift.style.opacity = '0';
      body.style.clipPath = '';
      body.style.transition = 'opacity 0.25s ease';
      body.style.opacity = phase === 'unrolling-out' ? '1' : '0';
      return;
    }

    /**
     * Draws one frame. `front` is the distance (px, from the left edge) of the point where
     * the sheet enters the roll; everything left of it is wound into the cylinder.
     */
    const drawFrame = (front: number, fade: number) => {
      const W = viewport.clientWidth;
      const sw = slatWidth;
      const rolled = Math.max(0, front);
      // Spiral radius: each wound slip adds ~3.4px of thickness to the roll.
      const maxR = Math.max(14, Math.min(44, W * 0.075));
      const r = Math.min(maxR, Math.sqrt(49 + (3.4 / Math.PI) * rolled));
      const cx = Math.min(Math.max(rolled, r), W - r);

      body.style.clipPath = `inset(0 0 0 ${cx.toFixed(1)}px)`;
      seams.style.opacity = String(0.92 * fade);

      lift.style.opacity = String(fade);
      lift.style.transform = `translateX(${(cx - 2).toFixed(1)}px)`;

      roll.style.visibility = 'visible';
      roll.style.opacity = String(fade);
      roll.style.width = `${(2 * r).toFixed(1)}px`;
      roll.style.transform = `translateX(${(cx - r).toFixed(1)}px)`;

      // Outer-layer slips: slip k (counted from the left edge of the sheet) sits at arc
      // distance s = rolled - centre(k) behind the contact point, i.e. at angle
      // θ = s / r − π measured from the top of the cylinder (0 = facing the viewer).
      const dTheta = sw / r;
      const lastSlat = Math.floor(rolled / sw);
      let used = 0;
      for (let k = lastSlat; k >= 0 && used < STRIPE_POOL; k -= 1) {
        const s = rolled - (k + 0.5) * sw;
        if (s < 0) continue;
        const theta = s / r - Math.PI;
        if (theta - dTheta / 2 > HALF_PI) break;
        if (theta + dTheta / 2 < -HALF_PI) continue;
        const a0 = Math.max(-HALF_PI, theta - dTheta / 2);
        const a1 = Math.min(HALF_PI, theta + dTheta / 2);
        const x0 = r + r * Math.sin(a0);
        const x1 = r + r * Math.sin(a1);
        const width = x1 - x0;
        if (width < 0.15) continue;

        const el = stripeRefs.current[used];
        used += 1;
        if (!el) continue;

        // Key light from the upper-left: strong falloff towards the silhouette edges,
        // a narrow varnish highlight, and a small per-slip tone variation.
        const lambert = Math.max(0, Math.cos(theta + 0.5));
        const spec = Math.exp(-Math.pow((theta + 0.42) / 0.16, 2));
        const tone = 0.84 + hash01(k) * 0.3;
        const brightness = (0.1 + 0.98 * Math.pow(lambert, 1.35)) * tone + spec * 0.6;
        const jitterTop = Math.round(hash01(k + 17) * 5);
        const jitterBottom = Math.round(hash01(k + 41) * 5);

        el.style.display = 'block';
        el.style.transform = `translateX(${x0.toFixed(2)}px)`;
        el.style.width = `${(width + 0.6).toFixed(2)}px`;
        el.style.top = `${jitterTop}px`;
        el.style.bottom = `${jitterBottom}px`;
        el.style.filter = `brightness(${brightness.toFixed(3)})`;
        el.style.setProperty('--slip-hue', String(Math.round(34 + hash01(k + 5) * 9)));
      }
      for (let i = used; i < STRIPE_POOL; i += 1) {
        const el = stripeRefs.current[i];
        if (el) el.style.display = 'none';
      }

      // Bamboo-slip click every time a new slip is picked up or laid down.
      if (lastSlat !== lastTickSlatRef.current) {
        const now = performance.now();
        if (lastTickSlatRef.current >= 0 && now - lastTickTimeRef.current > 26) {
          ancientSfx.playBambooSlatTick(Math.min(1, 0.45 + r / 60));
          lastTickTimeRef.current = now;
        }
        lastTickSlatRef.current = lastSlat;
      }
    };

    body.style.opacity = '';
    body.style.transition = '';
    lastTickSlatRef.current = -1;

    if (phase === 'coiled') {
      drawFrame(viewport.clientWidth, 1);
      return;
    }

    const duration =
      phase === 'rolling-in' ? BAMBOO_SCROLL_TIMINGS.rollInMs : BAMBOO_SCROLL_TIMINGS.unrollOutMs;
    const start = performance.now();

    const step = (now: number) => {
      const t = Math.min(1, (now - start) / duration);
      const W = viewport.clientWidth;
      let front: number;
      let fade: number;
      if (phase === 'rolling-in') {
        front = easeInOutSine(t) * W;
        fade = Math.min(1, t / 0.08);
      } else {
        front = (1 - easeInOutCubic(t)) * W;
        fade = t > 0.9 ? Math.max(0, (1 - t) / 0.1) : 1;
      }
      drawFrame(front, fade);
      if (t < 1) {
        rafRef.current = requestAnimationFrame(step);
      } else {
        rafRef.current = null;
        if (phase === 'unrolling-out') {
          // Leave the freshly unrolled sheet perfectly clean.
          body.style.clipPath = '';
          seams.style.opacity = '0';
          lift.style.opacity = '0';
          roll.style.opacity = '0';
          roll.style.visibility = 'hidden';
        }
      }
    };
    rafRef.current = requestAnimationFrame(step);

    return () => {
      if (rafRef.current !== null) {
        cancelAnimationFrame(rafRef.current);
        rafRef.current = null;
      }
    };
  }, [phase, slatWidth]);

  return (
    <div ref={viewportRef} className={`ta-scroll-viewport ${className}`}>
      <SheetContext.Provider value={{ phase, slatWidth, bodyRef, seamsRef, liftRef }}>
        {children}
      </SheetContext.Provider>
      <div ref={rollRef} aria-hidden="true" className="ta-slip-roll">
        {Array.from({ length: STRIPE_POOL }, (_, i) => (
          <div
            key={i}
            ref={(el) => {
              stripeRefs.current[i] = el;
            }}
            className="ta-slip-roll-slat"
          />
        ))}
        <div className="ta-slip-roll-gloss" />
      </div>
    </div>
  );
}
