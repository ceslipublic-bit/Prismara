import React from 'react';
import { AlertCircle, RefreshCw } from 'lucide-react';
import { logDebug } from '@/utils/debugLogger.js';

export class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null, errorInfo: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  componentDidCatch(error, errorInfo) {
    logDebug('error', `ErrorBoundary caught error in ${this.props.name || 'Component'}`, { 
      message: error.message, 
      stack: error.stack,
      componentStack: errorInfo.componentStack 
    });
    this.setState({ errorInfo });
  }

  handleReset = () => {
    this.setState({ hasError: false, error: null, errorInfo: null });
    // Optional: trigger a reset callback if passed from parent
    if (this.props.onReset) {
      this.props.onReset();
    }
  };

  render() {
    if (this.state.hasError) {
      if (this.props.fallback) {
        return this.props.fallback;
      }

      return (
        <div className="flex flex-col items-center justify-center p-8 m-4 rounded-2xl border border-destructive/20 bg-destructive/5 text-center space-y-4">
          <div className="w-12 h-12 rounded-full bg-destructive/10 flex items-center justify-center text-destructive mb-2">
            <AlertCircle className="w-6 h-6" />
          </div>
          <div>
            <h3 className="text-lg font-bold text-foreground">Something went wrong</h3>
            <p className="text-sm text-muted-foreground mt-1">Failed to render {this.props.name || 'this component'}</p>
          </div>
          
          {import.meta.env.MODE !== 'production' && this.state.error && (
            <pre className="mt-4 p-4 bg-background border border-border rounded-lg text-xs text-left overflow-auto max-w-full w-full max-h-[200px] text-destructive/80">
              {this.state.error.toString()}
            </pre>
          )}

          <button 
            onClick={this.handleReset}
            className="mt-4 flex items-center gap-2 px-4 py-2 bg-secondary hover:bg-secondary/80 text-secondary-foreground rounded-lg transition-colors text-sm font-medium"
          >
            <RefreshCw className="w-4 h-4" />
            Try Again
          </button>
        </div>
      );
    }

    return this.props.children;
  }
}

export default ErrorBoundary;