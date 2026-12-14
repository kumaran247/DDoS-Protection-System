import { HashRouter, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { NotificationProvider } from './context/NotificationContext';
import Layout from './components/Layout';
import Home from './pages/Home';
import TrafficSimulator from './pages/TrafficSimulator';
import Detection from './pages/Detection';
import Protection from './pages/Protection';
import Dashboard from './pages/Dashboard';
import Analytics from './pages/Analytics';
import Architecture from './pages/Architecture';
import Admin from './pages/Admin';
import Reports from './pages/Reports';

function App() {
  return (
    <AuthProvider>
      <NotificationProvider>
        <HashRouter>
          <Routes>
            <Route element={<Layout />}>
              <Route path="/" element={<Home />} />
              <Route path="/simulator" element={<TrafficSimulator />} />
              <Route path="/detection" element={<Detection />} />
              <Route path="/protection" element={<Protection />} />
              <Route path="/dashboard" element={<Dashboard />} />
              <Route path="/analytics" element={<Analytics />} />
              <Route path="/architecture" element={<Architecture />} />
              <Route path="/admin" element={<Admin />} />
              <Route path="/login" element={<Admin initialMode="login" />} />
              <Route path="/register" element={<Admin initialMode="register" />} />
              <Route path="/reports" element={<Reports />} />
            </Route>
          </Routes>
        </HashRouter>
      </NotificationProvider>
    </AuthProvider>
  );
}

export default App;
