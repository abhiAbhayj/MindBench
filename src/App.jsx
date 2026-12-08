import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { ExamProvider } from './context/ExamContext';
import { ThemeProvider } from './context/ThemeContext';
import DashboardPage from './pages/DashboardPage';
import ExamInstructionsPage from './pages/ExamInstructionsPage';
import ExamSessionPage from './pages/ExamSessionPage';
import LearnPage from './pages/LearnPage';
import ResultsPage from './pages/ResultsPage';

export default function App() {
  return (
    <ThemeProvider>
      <ExamProvider>
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<DashboardPage />} />
            <Route path="/learn" element={<LearnPage />} />
            <Route path="/exam/:examId/instructions" element={<ExamInstructionsPage />} />
            <Route path="/exam/:examId/session" element={<ExamSessionPage />} />
            <Route path="/results/:attemptId" element={<ResultsPage />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </BrowserRouter>
      </ExamProvider>
    </ThemeProvider>
  );
}
