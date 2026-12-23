import { useEffect, useState } from 'react';
import { X } from 'lucide-react';
import { getInstallPlatform, mayShowInstallBanner, snoozeInstallBanner, type InstallState } from '../utils/pwa';

const DELAY_MS = 4000;

/** Small install invitation at the bottom of the lesson page. It never covers the Thư đồng button or a dialog. */
export default function InstallAppBanner({ install, onInstall }: { install: InstallState; onInstall: () => void }) {
  const [ready, setReady] = useState(false);
  const [closed, setClosed] = useState(false);

  useEffect(() => {
    const timer = window.setTimeout(() => setReady(true), DELAY_MS);
    return () => window.clearTimeout(timer);
  }, []);

  if (!ready || closed || !mayShowInstallBanner(install, getInstallPlatform())) return null;

  const close = () => {
    snoozeInstallBanner();
    setClosed(true);
  };

  return (
    <aside
      data-testid="install-banner"
      aria-label="Cài app vào máy"
      className="ta-install-banner fixed z-[45] left-3 right-[84px] bottom-[max(12px,env(safe-area-inset-bottom))] flex items-center gap-2.5 rounded-xl border-2 border-[#3B2416] bg-[#FFF8EB] p-2 shadow-[0_10px_24px_rgba(31,18,10,0.3)] sm:left-5 sm:right-auto sm:bottom-5 sm:max-w-[460px] sm:gap-3 sm:p-2.5"
    >
      <img src="/assets/icons/icon-192.png" alt="" width={44} height={44} className="hidden h-11 w-11 shrink-0 rounded-lg min-[400px]:block" />
      <div className="min-w-0 flex-1">
        <p className="text-sm font-bold leading-snug text-[#1F120A]">
          Cài <span className="sm:hidden">app</span>
          <span className="hidden sm:inline">Trường An</span> vào máy
        </p>
        <p className="hidden text-[13px] leading-snug text-[#5C3A21] sm:block">Mở nhanh như một app, xem lại bài cả khi mất mạng.</p>
      </div>
      <button
        type="button"
        data-testid="install-banner-action"
        onClick={() => {
          close();
          onInstall();
        }}
        className="min-h-11 shrink-0 rounded-lg bg-[#A33325] px-3 text-sm font-bold whitespace-nowrap text-[#FFFDF8] hover:bg-[#8E2323] cursor-pointer"
      >
        {install.canPrompt ? 'Cài đặt' : 'Cách cài'}
      </button>
      <button
        type="button"
        onClick={close}
        aria-label="Đóng lời mời cài app"
        className="-ml-1.5 inline-flex h-11 w-9 shrink-0 items-center justify-center rounded-lg text-[#5C3A21] hover:bg-[#F3E5CA] cursor-pointer"
      >
        <X className="h-4 w-4" />
      </button>
    </aside>
  );
}
