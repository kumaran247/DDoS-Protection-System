import { Outlet } from 'react-router-dom';
import Navbar from './Navbar';
import Footer from './Footer';

const Layout = () => {
  return (
    <div className="app-shell relative min-h-screen bg-[var(--bg-primary)] text-[var(--text-primary)] selection:bg-cyan-500/25 selection:text-cyan-100">
      <Navbar />
      <main className="relative z-10">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
};

export default Layout;
