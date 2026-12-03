import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { AppLayout } from './components/AppLayout';
import { DashboardPage } from './pages/DashboardPage';
import { LoginPage } from './pages/LoginPage';
import { TurmasPage } from './pages/TurmasPage';
import { AlunosPage } from './pages/AlunosPage';
import { OcorrenciasPage } from './pages/OcorrenciasPage';
import { MedidasPage } from './pages/MedidasPage';
import { HistoricoAlunoPage } from './pages/HistoricoAlunoPage';

export function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          <Route element={<AppLayout />}>
            <Route path="/" element={<DashboardPage />} />
            <Route path="/login" element={<LoginPage />} />
            <Route path="/turmas" element={<TurmasPage />} />
            <Route path="/alunos" element={<AlunosPage />} />
            <Route path="/ocorrencias" element={<OcorrenciasPage />} />
            <Route path="/medidas" element={<MedidasPage />} />
            <Route path="/historico" element={<HistoricoAlunoPage />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}

export default App;
