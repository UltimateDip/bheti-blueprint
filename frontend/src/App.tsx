import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';

/* Public Components */
import MainLayout from './components/MainLayout';
import Home from './pages/Home';
import Videos from './pages/Videos';
import Experts from './pages/Experts';
import Articles from './pages/Articles';
import Consultation from './pages/Consultation';
import Login from './pages/Login';

/* Admin Components */
import AdminLayout from './components/AdminLayout';
import Dashboard from './pages/admin/Dashboard';
import ManageVideos from './pages/admin/ManageVideos';
import ManageExperts from './pages/admin/ManageExperts';
import ManageArticles from './pages/admin/ManageArticles';
import ManageConsultations from './pages/admin/ManageConsultations';

// Simple Protected Route Wrapper
const ProtectedRoute = ({ children }: { children: React.ReactNode }) => {
  const token = localStorage.getItem('token');
  if (!token) {
    return <Navigate to="/login" replace />;
  }
  return <>{children}</>;
};

function App() {
  return (
    <Router>
      <Routes>
        {/* Public Routes wrapped in MainLayout (Navbar + Footer) */}
        <Route path="/" element={<MainLayout />}>
          <Route index element={<Home />} />
          <Route path="videos" element={<Videos />} />
          <Route path="experts" element={<Experts />} />
          <Route path="articles" element={<Articles />} />
          <Route path="consultation" element={<Consultation />} />
          <Route path="login" element={<Login />} />
        </Route>

        {/* Admin Routes wrapped in AdminLayout (Sidebar + Admin Header) */}
        <Route 
          path="/admin" 
          element={
            <ProtectedRoute>
              <AdminLayout />
            </ProtectedRoute>
          }
        >
          <Route index element={<Dashboard />} />
          <Route path="videos" element={<ManageVideos />} />
          <Route path="experts" element={<ManageExperts />} />
          <Route path="articles" element={<ManageArticles />} />
          <Route path="consultations" element={<ManageConsultations />} />
        </Route>
      </Routes>
    </Router>
  );
}

export default App;
