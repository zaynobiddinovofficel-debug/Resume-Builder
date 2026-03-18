import { BrowserRouter, Routes, Route, Link, useLocation } from 'react-router-dom';
import Home from './pages/Home';
import Templates from './pages/Templates';
import Builder from './pages/Builder';
import Preview from './pages/Preview';
import './index.css';

const Navigation = () => {
  const location = useLocation();
  if (location.pathname === '/preview') return null;

  return (
    <header className="sticky top-0 z-20 w-full bg-white/90 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4">
        <Link to="/" className="flex items-center gap-2 text-lg font-bold text-ink">
          <div className="h-10 w-10 rounded-xl bg-gradient-to-br from-blue-500 to-sky-400 shadow-soft" />
          <span>Resume Builder</span>
        </Link>
        <nav className="flex items-center gap-3 text-sm font-semibold text-slate-700">
          <Link className="hover:text-blue-700" to="/templates">
            Templates
          </Link>
          <Link className="hover:text-blue-700" to="/builder">
            Builder
          </Link>
          <Link className="hover:text-blue-700" to="/preview">
            Preview
          </Link>
        </nav>
      </div>
    </header>
  );
};

const AppShell = () => (
  <BrowserRouter>
    <Navigation />
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/templates" element={<Templates />} />
      <Route path="/builder" element={<Builder />} />
      <Route path="/preview" element={<Preview />} />
    </Routes>
  </BrowserRouter>
);

export default AppShell;
