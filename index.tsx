import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import { LanguageProvider, useTranslations } from './i18n';

const ErrorDisplay = ({ error, onReset }: { error: Error | null; onReset: () => void; }) => {
  const { t } = useTranslations();
  
  return (
    <div className="min-h-screen bg-gray-900 text-white flex flex-col items-center justify-center p-4">
      <h1 className="text-3xl font-bold text-red-500">{t.errorBoundaryTitle}</h1>
      <p className="mt-2 text-gray-300">{t.errorBoundarySubtitle}</p>
      <div className="mt-4 p-4 bg-gray-800 rounded-lg w-full max-w-2xl text-left">
        <h2 className="text-xl font-semibold text-red-400">{t.errorBoundaryDetails}</h2>
        <pre className="mt-2 text-sm text-gray-400 whitespace-pre-wrap">
          {error?.toString()}
        </pre>
      </div>
       <button 
        onClick={onReset}
        className="mt-6 px-4 py-2 bg-cyan-600 text-white font-semibold rounded-lg hover:bg-cyan-700 transition-colors"
      >
        {t.errorBoundaryReload}
      </button>
    </div>
  );
};

class ErrorBoundary extends React.Component<
  { children: React.ReactNode },
  { hasError: boolean; error: Error | null }
> {
  constructor(props: { children: React.ReactNode }) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error: Error) {
    return { hasError: true, error };
  }

  componentDidCatch(error: Error, errorInfo: React.ErrorInfo) {
    console.error("ErrorBoundary caught an error:", error, errorInfo);
  }
  
  resetState = () => this.setState({ hasError: false, error: null });

  render() {
    if (this.state.hasError) {
      return <ErrorDisplay error={this.state.error} onReset={this.resetState} />;
    }

    return this.props.children;
  }
}


const rootElement = document.getElementById('root');
if (!rootElement) {
  throw new Error("Could not find root element to mount to");
}

const root = ReactDOM.createRoot(rootElement);
root.render(
  <React.StrictMode>
    <LanguageProvider>
      <ErrorBoundary>
        <App />
      </ErrorBoundary>
    </LanguageProvider>
  </React.StrictMode>
);
