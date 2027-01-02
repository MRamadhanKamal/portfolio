import { Component, type ErrorInfo, type ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, RotateCw } from 'lucide-react';
import type { Lang } from '../types/portfolio';
import { uiCopy } from '../utils/i18n';

interface ErrorBoundaryProps {
  lang: Lang;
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
    if (import.meta.env.DEV) {
      console.error('Route render error:', error, info);
    }
  }

  private handleReload = () => {
    window.location.reload();
  };

  render() {
    if (!this.state.hasError) {
      return this.props.children;
    }

    const copy = uiCopy[this.props.lang];

    return (
      <main id="main-content" className="container not-found" role="alert">
        <h1>{copy.errorBoundaryTitle}</h1>
        <p>{copy.errorBoundaryDesc}</p>
        <div className="error-actions">
          <button type="button" className="btn btn-primary" onClick={this.handleReload}>
            <RotateCw size={16} strokeWidth={2} aria-hidden="true" />
            {copy.reloadPage}
          </button>
          <Link className="btn btn-secondary" to="/">
            <ArrowLeft size={16} strokeWidth={2} className="icon-nudge-left" aria-hidden="true" />
            {copy.backHome}
          </Link>
        </div>
      </main>
    );
  }
}
