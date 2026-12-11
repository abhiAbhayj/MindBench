import { Component, useEffect } from 'react';
import { BrowserRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { ExamProvider } from './context/ExamContext';
import { ThemeProvider } from './context/ThemeContext';
import DashboardPage from './pages/DashboardPage';
import ExamInstructionsPage from './pages/ExamInstructionsPage';
import ExamSessionPage from './pages/ExamSessionPage';
import InterviewsPage from './pages/InterviewsPage';
import LearnPage from './pages/LearnPage';
import ResultsPage from './pages/ResultsPage';

class AppErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, message: '' };
  }

  static getDerivedStateFromError(error) {
    return {
      hasError: true,
      message: error?.message || 'Unexpected rendering error occurred.',
    };
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="flex min-h-screen flex-col items-center justify-center bg-slate-50 px-4 text-center dark:bg-slate-950">
          <div className="max-w-md rounded-2xl border border-rose-200 bg-white p-6 shadow-card dark:border-rose-500/30 dark:bg-slate-900">
            <h1 className="text-lg font-bold text-slate-900 dark:text-white">
              Something went wrong in the UI
            </h1>
            <p className="mt-2 font-mono text-xs text-rose-600 dark:text-rose-400">
              {this.state.message}
            </p>
            <button
              type="button"
              onClick={() => {
                this.setState({ hasError: false, message: '' });
                window.location.href = '/';
              }}
              className="mt-4 rounded-xl bg-indigo-600 px-4 py-2 text-sm font-semibold text-white hover:bg-indigo-700"
            >
              Reload Dashboard
            </button>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}

function ScrollToTop() {
  const { pathname, search, hash } = useLocation();

  useEffect(() => {
    if (hash) return;
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [pathname, search, hash]);

  return null;
}

export default function App() {
  return (
    <AppErrorBoundary>
      <ThemeProvider>
        <ExamProvider>
          <BrowserRouter>
            <ScrollToTop />
            <Routes>
              <Route path="/" element={<DashboardPage />} />
              <Route path="/interviews" element={<InterviewsPage />} />
              <Route path="/learn" element={<LearnPage />} />
              <Route path="/exam/:examId/instructions" element={<ExamInstructionsPage />} />
              <Route path="/exam/:examId/session" element={<ExamSessionPage />} />
              <Route path="/results/:attemptId" element={<ResultsPage />} />
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </BrowserRouter>
        </ExamProvider>
      </ThemeProvider>
    </AppErrorBoundary>
  );
}
