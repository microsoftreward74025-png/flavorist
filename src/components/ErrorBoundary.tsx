import { Component, ErrorInfo, ReactNode } from 'react';

interface ErrorBoundaryProps {
  children: ReactNode;
}

interface ErrorBoundaryState {
  hasError: boolean;
}

export class ErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  state: ErrorBoundaryState = { hasError: false };

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error('Application render error:', error, info);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-secondary text-on-secondary flex items-center justify-center p-6">
          <div className="max-w-md w-full bg-surface text-on-surface rounded-xl p-8 shadow-lg text-center flex flex-col gap-4">
            <h1 className="font-headline text-headline-lg text-secondary uppercase">
              Something went wrong
            </h1>
            <p className="font-body text-body-md text-outline">
              Please reload the page to continue ordering from Flavorist Fast Food.
            </p>
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="btn-proto bg-primary text-on-primary font-label text-label-lg py-3 px-6 rounded-full"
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
