import React from 'react';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { AppProvider } from './context/AppContext';
import AppLayout from './components/AppLayout';
import ToastContainer from './components/ToastContainer';
import UpgradeModal from './components/UpgradeModal';
import Dashboard from './pages/Dashboard';
import MockLibrary from './pages/MockLibrary';
import PdfConverter from './pages/PdfConverter';
import ExamEngine from './pages/ExamEngine';
import ResultsPage from './pages/ResultsPage';
import AttemptHistory from './pages/AttemptHistory';
import MistakeNotebook from './pages/MistakeNotebook';
import FormulaVault from './pages/FormulaVault';
import ProAccess from './pages/ProAccess';
import LiveDuel from './pages/LiveDuel';

function WithLayout({ children }) {
  return <AppLayout>{children}</AppLayout>;
}

export default function App() {
  return (
    <AppProvider>
      <BrowserRouter>
        <Routes>
          {/* Full-screen distraction-free CBT simulator */}
          <Route path="/exam/:sessionId" element={<ExamEngine />} />

          {/* Standard app shell routes */}
          <Route
            path="/"
            element={
              <WithLayout>
                <Dashboard />
              </WithLayout>
            }
          />
          <Route
            path="/mocks"
            element={
              <WithLayout>
                <MockLibrary />
              </WithLayout>
            }
          />
          <Route
            path="/duel"
            element={
              <WithLayout>
                <LiveDuel />
              </WithLayout>
            }
          />
          <Route
            path="/converter"
            element={
              <WithLayout>
                <PdfConverter />
              </WithLayout>
            }
          />
          <Route
            path="/results/:attemptId"
            element={
              <WithLayout>
                <ResultsPage />
              </WithLayout>
            }
          />
          <Route
            path="/history"
            element={
              <WithLayout>
                <AttemptHistory />
              </WithLayout>
            }
          />
          <Route
            path="/mistakes"
            element={
              <WithLayout>
                <MistakeNotebook />
              </WithLayout>
            }
          />
          <Route
            path="/formulas"
            element={
              <WithLayout>
                <FormulaVault />
              </WithLayout>
            }
          />
          <Route
            path="/pro"
            element={
              <WithLayout>
                <ProAccess />
              </WithLayout>
            }
          />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
        <UpgradeModal />
        <ToastContainer />
      </BrowserRouter>
    </AppProvider>
  );
}
