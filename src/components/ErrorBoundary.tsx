import { Component, ErrorInfo, ReactNode } from 'react';

interface Props {
  children: ReactNode;
}

interface State {
  hasError: boolean;
  message: string;
}

export class ErrorBoundary extends Component<Props, State> {
  public state: State = {
    hasError: false,
    message: '',
  };

  public static getDerivedStateFromError(error: Error): State {
    return {
      hasError: true,
      message: error.message || 'An unexpected error occurred.',
    };
  }

  public componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.error('Uncaught application error:', error, errorInfo);
  }

  public render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-[#080808] text-white flex items-center justify-center p-6">
          <div className="max-w-md w-full bg-[#151515] border border-white/10 p-8">
            <p className="text-xs uppercase tracking-[0.2em] text-[#D4AF37] mb-3">
              Application Notice
            </p>
            <h2 className="font-display text-2xl font-bold uppercase tracking-tight mb-3">
              Something went wrong
            </h2>
            <p className="text-sm text-[#A0A0A0] leading-relaxed mb-6">
              Please reload the page to restore your session. If the issue persists, contact Gold Gym at +91 88840 94325.
            </p>
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="px-6 py-3 bg-[#D4AF37] text-[#080808] font-semibold text-sm uppercase tracking-wider hover:bg-[#E5C158] transition-colors cursor-pointer"
            >
              Reload Page
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
