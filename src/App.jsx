import { lazy, Suspense } from 'react';
import { BrowserRouter as Router, Routes, Route, useNavigate } from 'react-router-dom';
import Home from './pages/Home';
import StatusState from './components/ui/StatusState';

const LiveDemo = lazy(() => import('./pages/LiveDemo'));
const TemplateViewer = lazy(() => import('./pages/TemplateViewer'));

function NotFoundPage() {
  const navigate = useNavigate();
  return (
    <StatusState
      title="Halaman Tidak Ditemukan"
      description="Halaman yang Anda cari tidak tersedia atau telah dipindahkan."
      actionLabel="Kembali ke Beranda"
      onAction={() => navigate('/')}
    />
  );
}

function App() {
  return (
    <Router>
      <Suspense fallback={<StatusState title="Memuat Halaman..." loading />}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/demo/:id" element={<LiveDemo />} />
          <Route path="/demo" element={<LiveDemo />} />
          <Route path="/template/:id" element={<TemplateViewer />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </Suspense>
    </Router>
  );
}

export default App;
