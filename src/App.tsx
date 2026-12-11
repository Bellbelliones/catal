import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { AppLayout } from './components/AppLayout';
import { ProtectedRoute } from './components/ProtectedRoute';
import { ROUTE_PERMISSIONS } from './lib/permissions';
import { DashboardPage } from './pages/DashboardPage';
import { LoginPage } from './pages/LoginPage';
import { TurmasPage } from './pages/TurmasPage';
import { AlunosPage } from './pages/AlunosPage';
import { OcorrenciasPage } from './pages/OcorrenciasPage';
import { MedidasPage } from './pages/MedidasPage';
import { HistoricoAlunoPage } from './pages/HistoricoAlunoPage';
import { RelatorioTurmasPage } from './pages/RelatorioTurmasPage';

export function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          <Route element={<AppLayout />}>
            <Route path="/login" element={<LoginPage />} />

            <Route
              path="/"
              element={
                <ProtectedRoute allowedProfiles={ROUTE_PERMISSIONS['/']}>
                  <DashboardPage />
                </ProtectedRoute>
              }
            />
            <Route
              path="/turmas"
              element={
                <ProtectedRoute allowedProfiles={ROUTE_PERMISSIONS['/turmas']}>
                  <TurmasPage />
                </ProtectedRoute>
              }
            />
            <Route
              path="/alunos"
              element={
                <ProtectedRoute allowedProfiles={ROUTE_PERMISSIONS['/alunos']}>
                  <AlunosPage />
                </ProtectedRoute>
              }
            />
            <Route
              path="/ocorrencias"
              element={
                <ProtectedRoute allowedProfiles={ROUTE_PERMISSIONS['/ocorrencias']}>
                  <OcorrenciasPage />
                </ProtectedRoute>
              }
            />
            <Route
              path="/medidas"
              element={
                <ProtectedRoute allowedProfiles={ROUTE_PERMISSIONS['/medidas']}>
                  <MedidasPage />
                </ProtectedRoute>
              }
            />
            <Route
              path="/historico"
              element={
                <ProtectedRoute allowedProfiles={ROUTE_PERMISSIONS['/historico']}>
                  <HistoricoAlunoPage />
                </ProtectedRoute>
              }
            />
            <Route
              path="/relatorios"
              element={
                <ProtectedRoute allowedProfiles={ROUTE_PERMISSIONS['/relatorios']}>
                  <RelatorioTurmasPage />
                </ProtectedRoute>
              }
            />

            <Route path="*" element={<Navigate to="/" replace />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}

export default App;
