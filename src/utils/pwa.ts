/** Install state of the app (PWA): what this browser can do, and when the install banner may show. */

interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<{ outcome: 'accepted' | 'dismissed' }>;
}

export type InstallPlatform = 'ios' | 'android' | 'desktop' | 'mac-safari' | 'in-app' | 'other';

export interface InstallState {
  /** Running from the home screen or its own window, or just installed. */
  installed: boolean;
  /** The browser offers its own one-tap install window. */
  canPrompt: boolean;
}

const SNOOZE_KEY = 'truong-an-install-banner';
const DAY_MS = 24 * 60 * 60 * 1000;

let promptEvent: BeforeInstallPromptEvent | null = null;
let state: InstallState = { installed: false, canPrompt: false };
const listeners = new Set<() => void>();

function setState(next: Partial<InstallState>) {
  state = { ...state, ...next };
  listeners.forEach((listener) => listener());
}

export function subscribeInstall(listener: () => void): () => void {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

export function getInstallState(): InstallState {
  return state;
}

export function detectInstallPlatform(ua: string, maxTouchPoints = 0): InstallPlatform {
  // Links opened inside chat and social apps: these built-in browsers cannot install anything.
  if (/FBAN|FBAV|FB_IAB|Instagram|Zalo|\bLine\/|MicroMessenger|musical_ly|BytedanceWebview|TikTok/i.test(ua)) return 'in-app';
  // iPadOS introduces itself as a Mac, but only the iPad has a touch screen.
  if (/iPhone|iPad|iPod/.test(ua) || (/Macintosh/.test(ua) && maxTouchPoints > 1)) return 'ios';
  if (/Android/.test(ua)) return 'android';
  if (/Chrome\/|Chromium\/|Edg\//.test(ua)) return 'desktop';
  if (/Macintosh/.test(ua) && /Version\/(\d+)/.test(ua) && Number(/Version\/(\d+)/.exec(ua)?.[1]) >= 17) return 'mac-safari';
  return 'other';
}

export function getInstallPlatform(): InstallPlatform {
  return detectInstallPlatform(navigator.userAgent, navigator.maxTouchPoints);
}

function readSnooze(): { until: number; count: number } {
  try {
    const saved = JSON.parse(localStorage.getItem(SNOOZE_KEY) ?? 'null');
    return { until: Number(saved?.until) || 0, count: Number(saved?.count) || 0 };
  } catch {
    return { until: 0, count: 0 };
  }
}

/** First time: quiet for two weeks. After that: three months. */
export function snoozeInstallBanner() {
  const count = readSnooze().count + 1;
  try {
    localStorage.setItem(SNOOZE_KEY, JSON.stringify({ until: Date.now() + (count === 1 ? 14 : 90) * DAY_MS, count }));
  } catch {
    // Private mode: the banner stays closed for this visit only.
  }
}

/** Whether the banner may show by itself. The entry in the Án thư menu is always available. */
export function mayShowInstallBanner(current: InstallState, platform: InstallPlatform): boolean {
  if (current.installed || readSnooze().until > Date.now()) return false;
  if (current.canPrompt) return true;
  // Chromium stays silent when the app is already installed, so don't nag there without its signal.
  if ('onbeforeinstallprompt' in window && platform !== 'in-app') return false;
  return platform !== 'other';
}

/** Opens the browser's own install window. Must run inside a tap or click. */
export async function promptInstall(): Promise<boolean> {
  const event = promptEvent;
  if (!event) return false;
  promptEvent = null; // Each event can be used once.
  setState({ canPrompt: false });
  const { outcome } = await event.prompt();
  return outcome === 'accepted';
}

/** Saves the pictures and fonts that loaded before the worker took control. */
function warmCache(worker: ServiceWorker | null) {
  const urls = performance.getEntriesByType('resource').map((entry) => entry.name);
  worker?.postMessage({ type: 'warm', urls: [...new Set(urls)] });
}

export function setupPwa() {
  const standalone =
    window.matchMedia('(display-mode: standalone)').matches ||
    (navigator as Navigator & { standalone?: boolean }).standalone === true;
  if (standalone) setState({ installed: true });

  window.addEventListener('beforeinstallprompt', (event) => {
    event.preventDefault();
    promptEvent = event as BeforeInstallPromptEvent;
    setState({ canPrompt: true });
  });
  window.addEventListener('appinstalled', () => {
    promptEvent = null;
    setState({ installed: true, canPrompt: false });
  });

  if (!import.meta.env.PROD || !('serviceWorker' in navigator)) return;
  if (!navigator.serviceWorker.controller) {
    navigator.serviceWorker.addEventListener(
      'controllerchange',
      // Wait a little: files still downloading at this moment are not in the list yet.
      () => window.setTimeout(() => warmCache(navigator.serviceWorker.controller), 3000),
      { once: true }
    );
  }
  // After load, so saving the app never competes with the first lesson.
  const register = () => {
    navigator.serviceWorker.register('/sw.js').catch((error) => console.warn('[pwa] service worker', error));
  };
  if (document.readyState === 'complete') register();
  else window.addEventListener('load', register, { once: true });
}
