import { Component, type ErrorInfo, type ReactNode } from 'react';

type Props = { children: ReactNode };
type State = { error: Error | null };

/** Top-level crash screen so a render error never leaves a blank field app. */
export class ErrorBoundary extends Component<Props, State> {
  state: State = { error: null };

  static getDerivedStateFromError(error: Error): State {
    return { error };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error('Amped Calc crashed', error, info.componentStack);
  }

  render() {
    if (!this.state.error) return this.props.children;
    return (
      <div className="error-boundary" role="alert">
        <h1>Something went wrong</h1>
        <p>The calculator hit an unexpected error. Reload to keep working.</p>
        <button type="button" className="btn btn-brand" onClick={() => window.location.reload()}>
          Reload App
        </button>
      </div>
    );
  }
}
