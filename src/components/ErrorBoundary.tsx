import { Component, type ErrorInfo, type ReactNode } from 'react';
import { AlertTriangle, RotateCcw } from 'lucide-react';

interface ErrorBoundaryProps {
  children: ReactNode;
  scopeLabel?: string;
  onReset?: () => void;
}

interface ErrorBoundaryState {
  hasError: boolean;
  errorMessage: string;
}

export default class ErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  public state: ErrorBoundaryState = {
    hasError: false,
    errorMessage: '',
  };

  public static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return {
      hasError: true,
      errorMessage: error?.message || 'Đã xảy ra sự cố hiển thị tạm thời.',
    };
  }

  public componentDidCatch(error: Error, info: ErrorInfo): void {
    console.error(
      `[ErrorBoundary${this.props.scopeLabel ? `:${this.props.scopeLabel}` : ''}]`,
      error,
      info.componentStack
    );
  }

  private handleRecover = () => {
    this.setState({ hasError: false, errorMessage: '' });
    this.props.onReset?.();
  };

  private handleReload = () => {
    if (typeof window !== 'undefined') {
      window.location.reload();
    }
  };

  public render(): ReactNode {
    if (this.state.hasError) {
      return (
        <div
          role="alert"
          className="my-6 mx-auto max-w-xl rounded-2xl bg-[#FFFDF8] border-2 border-[#B84233]/55 p-6 text-center shadow-lg text-[#1F120A]"
        >
          <div className="w-12 h-12 mx-auto rounded-full bg-[#B84233]/12 border border-[#B84233]/35 flex items-center justify-center mb-3">
            <AlertTriangle className="w-6 h-6 text-[#B84233]" />
          </div>
          <h2 className="font-display text-xl font-bold text-[#1F120A]">
            Trang học gặp sự cố tạm thời
          </h2>
          <p className="text-xs sm:text-sm text-[#4A301F] mt-1.5 leading-relaxed">
            Tiến độ học và Danh vọng của bạn vẫn được lưu an toàn. Hãy nhấn khôi phục bên dưới để
            tiếp tục ngay.
          </p>
          <div className="mt-4 flex flex-wrap items-center justify-center gap-2.5">
            <button
              type="button"
              onClick={this.handleRecover}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#992425] hover:bg-[#7A1B1C] text-[#FFFDF8] text-xs sm:text-sm font-bold cursor-pointer transition-colors"
            >
              <RotateCcw className="w-4 h-4" />
              <span>Khôi phục màn hình</span>
            </button>
            <button
              type="button"
              onClick={this.handleReload}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#FAF3E3] hover:bg-[#EFE0C2] text-[#1F120A] border border-[#3B2416]/25 text-xs sm:text-sm font-semibold cursor-pointer transition-colors"
            >
              <span>Tải lại trang</span>
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
