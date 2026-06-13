import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Header } from './components/layout/Header';
import { Footer } from './components/layout/Footer';
import { ProtectedRoute } from './components/auth/ProtectedRoute';
import { HomePage } from './pages/HomePage';
import { PointsPage } from './pages/PointsPage';
import { CampaignsPage } from './pages/CampaignsPage';
import { AwarenessPage } from './pages/AwarenessPage';
import { LoginPage } from './pages/LoginPage';
import { RegisterPage } from './pages/RegisterPage';
import { AdminDashboard } from './pages/admin/AdminDashboard';
import { CampaignManagePage } from './pages/admin/CampaignManagePage';
import { CampaignForm } from './pages/admin/CampaignForm';

export default function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen flex flex-col">
        <Header />
        <main className="flex-1">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/pontos" element={<PointsPage />} />
            <Route path="/campanhas" element={<CampaignsPage />} />
            <Route path="/cuidados" element={<AwarenessPage />} />
            <Route path="/login" element={<LoginPage />} />
            <Route path="/cadastro" element={<RegisterPage />} />

            <Route element={<ProtectedRoute requiredRole="admin" />}>
              <Route path="/admin" element={<AdminDashboard />} />
              <Route path="/admin/campanhas" element={<CampaignManagePage />} />
              <Route path="/admin/campanhas/nova" element={<CampaignForm />} />
              <Route path="/admin/campanhas/:id/editar" element={<CampaignForm />} />
            </Route>

            <Route path="*" element={
              <div className="flex flex-col items-center justify-center min-h-[60vh] text-center px-4">
                <span className="text-6xl mb-4">🐾</span>
                <h1 className="font-heading font-bold text-2xl text-slate-800 mb-2">Página não encontrada</h1>
                <p className="text-slate-500 mb-6">Parece que você se perdeu no caminho...</p>
                <a href="/" className="px-5 py-2.5 bg-amber-500 text-white rounded-xl font-semibold hover:bg-amber-600 transition">
                  Voltar ao início
                </a>
              </div>
            } />
          </Routes>
        </main>
        <Footer />
      </div>
    </BrowserRouter>
  );
}
