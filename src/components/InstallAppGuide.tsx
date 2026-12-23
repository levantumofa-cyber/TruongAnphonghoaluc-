import { useEffect, useRef, useState, type PointerEvent, type ReactNode } from 'react';
import { Check, ChevronDown, Copy, X } from 'lucide-react';
import { getInstallPlatform, type InstallPlatform } from '../utils/pwa';

const B = ({ children }: { children: ReactNode }) => <strong className="font-bold text-[#8E2323]">{children}</strong>;

const GUIDES: Record<Exclude<InstallPlatform, 'other'>, { name: string; steps: ReactNode[]; note?: ReactNode }> = {
  ios: {
    name: 'iPhone, iPad',
    steps: [
      <>Bấm nút <B>Chia sẻ</B> (ô vuông có mũi tên lên). Nếu không thấy, bấm nút <B>…</B> cạnh thanh địa chỉ rồi chọn <B>Chia sẻ</B>.</>,
      <>Kéo xuống, chọn <B>Thêm vào Màn hình chính</B>. Nếu chưa thấy, bấm <B>Thêm</B> (nút …) để mở hết danh sách.</>,
      <>Để bật <B>Mở dưới dạng ứng dụng web</B>, rồi bấm <B>Thêm</B> ở góc trên.</>,
    ],
    note: 'App trên màn hình chính lưu tiến độ riêng với trình duyệt. Muốn giữ tiến độ đang có, hãy đăng nhập Google ở 案 Án thư, mục Đồng bộ Cloud, trên cả hai nơi.',
  },
  android: {
    name: 'Điện thoại Android',
    steps: [
      <>Bấm nút <B>⋮</B> ở góc trình duyệt Chrome.</>,
      <>Chọn <B>Cài đặt ứng dụng</B> hoặc <B>Thêm vào màn hình chính</B>.</>,
      <>Bấm <B>Cài đặt</B> để xác nhận.</>,
    ],
  },
  desktop: {
    name: 'Máy tính, Chrome hoặc Edge',
    steps: [
      <>Bấm biểu tượng <B>cài đặt</B> ở cuối thanh địa chỉ (màn hình có mũi tên xuống).</>,
      <>Nếu không thấy, mở menu của trình duyệt và tìm mục cài đặt trang này thành ứng dụng.</>,
      <>Bấm <B>Cài đặt</B> để xác nhận.</>,
    ],
  },
  'mac-safari': {
    name: 'Máy Mac, Safari',
    steps: [
      <>Trên thanh menu, mở <B>Tệp</B> (File).</>,
      <>Chọn <B>Thêm vào Dock</B> (Add to Dock).</>,
      <>Bấm <B>Thêm</B> để xác nhận.</>,
    ],
  },
  'in-app': {
    name: 'Đang mở trong Zalo, Facebook…',
    steps: [
      <>Trình duyệt bên trong ứng dụng này không cài được app. Bấm <B>Sao chép liên kết</B> bên dưới.</>,
      <>Mở <B>Safari</B> (iPhone) hoặc <B>Chrome</B> (Android) và dán liên kết vào thanh địa chỉ.</>,
      <>Khi trang mở ra, vào <B>案 Án thư</B>, chọn <B>Cài app vào máy</B>.</>,
    ],
  },
};

const OTHER_DEVICES = ['ios', 'android', 'desktop', 'mac-safari'] as const;

function Steps({ steps }: { steps: ReactNode[] }) {
  return (
    <ol className="space-y-3">
      {steps.map((step, i) => (
        <li key={i} className="flex gap-3 text-[15px] leading-relaxed text-[#1F120A]">
          <span aria-hidden="true" className="font-hanzi inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-md bg-[#8E2323] text-sm text-[#FFE9C2]">
            {'一二三'[i]}
          </span>
          <span className="min-w-0 pt-0.5">{step}</span>
        </li>
      ))}
    </ol>
  );
}

export default function InstallAppGuide({ onClose }: { onClose: () => void }) {
  const ref = useRef<HTMLDialogElement>(null);
  const pressedOutside = useRef(false);
  const [copied, setCopied] = useState<'idle' | 'ok' | 'failed'>('idle');
  const platform = getInstallPlatform();
  const guide = platform === 'other' ? null : GUIDES[platform];
  const link = window.location.origin;

  useEffect(() => {
    if (ref.current && !ref.current.open) ref.current.showModal();
  }, []);

  const isOutside = (e: PointerEvent<HTMLDialogElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
  };

  const copyLink = async () => {
    try {
      await navigator.clipboard.writeText(link);
      setCopied('ok');
    } catch {
      setCopied('failed');
    }
  };

  return (
    <dialog
      ref={ref}
      data-testid="install-guide"
      aria-labelledby="install-guide-title"
      onClose={onClose}
      onPointerDown={(e) => {
        pressedOutside.current = isOutside(e);
      }}
      onPointerUp={(e) => {
        if (pressedOutside.current && isOutside(e)) e.currentTarget.close();
      }}
      className="ta-install-guide mx-auto mt-auto mb-0 w-full max-w-none max-h-[88dvh] overflow-y-auto rounded-t-2xl border-t-2 border-[#3B2416] bg-[#FFF8EB] text-[#1F120A] sm:my-auto sm:max-w-md sm:rounded-2xl sm:border-2"
    >
      <div className="h-1.5 bg-[repeating-linear-gradient(90deg,#8E2323_0_10px,#C9A24A_10px_14px)]" aria-hidden="true" />
      <div className="px-4 pt-4 pb-[max(20px,env(safe-area-inset-bottom))] sm:px-6">
        <div className="flex items-start gap-3">
          <img src="/assets/icons/icon-192.png" alt="" width={56} height={56} className="h-14 w-14 shrink-0 rounded-xl" />
          <div className="min-w-0 flex-1">
            <h1 id="install-guide-title" className="font-display text-xl font-bold leading-tight">
              Cài Trường An vào máy
            </h1>
            <p className="mt-1 text-sm text-[#5C3A21]">{guide ? guide.name : 'Chọn thiết bị của bạn'}</p>
          </div>
          <button
            type="button"
            autoFocus
            onClick={() => ref.current?.close()}
            aria-label="Đóng hướng dẫn cài app"
            className="-mr-2 -mt-1 inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-[#5C3A21] hover:bg-[#F3E5CA] cursor-pointer"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="mt-5">
          {guide ? (
            <Steps steps={guide.steps} />
          ) : (
            <p className="text-[15px] leading-relaxed">
              Trình duyệt này chưa cài được app. Hãy mở trang bằng Chrome, Edge hoặc Safari rồi làm theo hướng dẫn dưới đây.
            </p>
          )}
        </div>

        {platform === 'in-app' && (
          <div className="mt-4">
            <button
              type="button"
              onClick={() => void copyLink()}
              className="inline-flex min-h-11 items-center gap-2 rounded-lg bg-[#A33325] px-4 text-sm font-bold text-[#FFFDF8] hover:bg-[#8E2323] cursor-pointer"
            >
              {copied === 'ok' ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
              {copied === 'ok' ? 'Đã sao chép' : 'Sao chép liên kết'}
            </button>
            <p role="status" className="mt-2 text-sm break-all text-[#5C3A21]">
              {copied === 'failed' ? `Chưa sao chép được. Bạn gõ địa chỉ này nhé: ${link}` : ''}
            </p>
          </div>
        )}

        {guide?.note && (
          <p className="mt-4 rounded-lg bg-[#F3E5CA]/70 px-3 py-2.5 text-sm leading-relaxed text-[#4A301F]">{guide.note}</p>
        )}

        <details className="group mt-4 border-t border-[#C88A2E]/40" open={!guide}>
          <summary className="flex min-h-11 items-center justify-between text-sm font-bold text-[#5C3A21] cursor-pointer">
            Cách cài trên thiết bị khác
            <ChevronDown className="h-4 w-4 group-open:rotate-180" aria-hidden="true" />
          </summary>
          <div className="space-y-5 pt-1 pb-2">
            {OTHER_DEVICES.filter((key) => key !== platform).map((key) => (
              <section key={key}>
                <h2 className="mb-2 text-sm font-bold">{GUIDES[key].name}</h2>
                <Steps steps={GUIDES[key].steps} />
              </section>
            ))}
          </div>
        </details>

        <p className="mt-2 text-sm leading-relaxed text-[#5C3A21]">
          Khi mất mạng, bạn vẫn mở được chữ của mọi bài và những tranh đã xem. Các tính năng AI và nhạc nền cần có mạng.
        </p>
      </div>
    </dialog>
  );
}
