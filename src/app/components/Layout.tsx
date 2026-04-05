import React from 'react';
import { NavLink, Outlet, useLocation } from 'react-router';
import { Moon, Sun, Menu, X, LogOut } from 'lucide-react';
import { useStore } from '../store';
import { toast } from 'sonner';

export function Layout() {
  const { theme, setTheme, role, setRole } = useStore();
  const [mobileMenuOpen, setMobileMenuOpen] = React.useState(false);
  const location = useLocation();

  const toggleTheme = () => setTheme(theme === 'dark' ? 'light' : 'dark');
  const toggleRole = () => setRole(role === 'Admin' ? 'Viewer' : 'Admin');

  // Close mobile menu on route change
  React.useEffect(() => {
    setMobileMenuOpen(false);
  }, [location.pathname]);

  const navLinks = [
    { to: '/', label: 'Dashboard' },
    { to: '/transactions', label: 'Transactions' },
    { to: '/insights', label: 'Insights' },
    { to: '/about', label: 'About' },
  ];

  return (
    <div className="min-h-screen flex flex-col w-full">
      {/* Top Nav */}
      <header className="sticky top-0 z-50 h-[64px] md:h-[64px] h-[56px] w-full bg-nav-glass border-b border-[var(--border-color)] shadow-nav transition-smooth">
        <div className="h-full max-w-[1360px] mx-auto px-4 md:px-8 flex items-center justify-between">

          {/* Left: Logo */}
          <div className="flex items-center gap-3 w-1/4">
            <button
              className="md:hidden text-[var(--text-secondary)] mr-2"
              onClick={() => setMobileMenuOpen(true)}
            >
              <Menu size={24} />
            </button>
            <div className="w-[28px] h-[28px] rounded-lg bg-accent-gradient flex items-center justify-center">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="text-white"><path d="M2 12h4l3-9 5 18 3-9h5" /></svg>
            </div>
            <span className="text-[18px] font-[700] text-[var(--text-primary)] tracking-tight">Equinox</span>
          </div>

          {/* Center: Desktop Nav Tabs */}
          <nav className="hidden md:flex items-center justify-center space-x-2 w-2/4 h-full">
            {navLinks.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                className={({ isActive }) => `
                  px-4 h-full flex items-center text-[15px] font-[600] transition-smooth relative group
                  ${isActive ? 'text-[var(--accent)]' : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'}
                `}
              >
                {({ isActive }) => (
                  <>
                    {link.label}
                    {isActive && (
                      <div className="absolute bottom-0 left-0 right-0 h-[2px] bg-accent-gradient" />
                    )}
                  </>
                )}
              </NavLink>
            ))}
          </nav>

          {/* Right: Desktop Actions */}
          <div className="hidden md:flex items-center justify-end gap-3 w-1/4">


            <div className="flex items-center bg-[var(--bg-base)] rounded-full p-[2px] border border-[var(--border-color)]">
              <button onClick={() => setRole('Viewer')} className={`px-3 py-1 text-[13px] font-[500] rounded-full transition-smooth ${role === 'Viewer' ? 'bg-[var(--accent)] text-white' : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'}`}>Viewer</button>
              <button onClick={() => setRole('Admin')} className={`px-3 py-1 text-[13px] font-[500] rounded-full transition-smooth ${role === 'Admin' ? 'bg-[var(--accent)] text-white' : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'}`}>Admin</button>
            </div>

            <button
              onClick={toggleTheme}
              className="w-9 h-9 flex items-center justify-center rounded-full text-[var(--text-secondary)] hover:bg-[var(--bg-surface-hover)] transition-smooth"
            >
              {theme === 'dark' ? <Moon size={18} /> : <Sun size={18} />}
            </button>

            <div className="relative group ml-1">
              <div className="w-[36px] h-[36px] rounded-full bg-accent-gradient flex items-center justify-center text-white text-[13px] font-[700] cursor-pointer shadow-sm">
                LM
              </div>
              {/* Dropdown on hover */}
              <div className="absolute right-0 top-full mt-2 w-48 bg-[var(--bg-surface)] border border-[var(--border-color)] rounded-xl shadow-card opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-smooth transform origin-top-right scale-95 group-hover:scale-100 p-2 z-[60]">
                <div className="px-3 py-2">
                  <p className="text-[14px] font-[600] text-[var(--text-primary)]">Lakshmi Narayana</p>
                  <p className="text-[13px] text-[var(--text-secondary)]">makineedi.ln@gmail.com</p>
                </div>
                <div className="h-px bg-[var(--border-color)] my-1" />
                <button className="w-full text-left px-3 py-2 text-[14px] font-[500] text-red-400 hover:bg-[var(--bg-surface-hover)] rounded-lg flex items-center gap-2">
                  <LogOut size={16} />
                  Sign Out
                </button>
              </div>
            </div>
          </div>

          {/* Right: Mobile User Avatar */}
          <div className="md:hidden flex items-center justify-end w-1/4">
            <div className="w-8 h-8 rounded-full bg-accent-gradient flex items-center justify-center text-white text-[11px] font-[700]">
              LM
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Menu Overlay */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-[100] bg-[var(--bg-surface)] flex flex-col md:hidden animate-in fade-in slide-in-from-bottom-4">
          <div className="flex items-center justify-between p-4 border-b border-[var(--border-color)]">
            <span className="text-[18px] font-bold text-[var(--text-primary)]">Menu</span>
            <button onClick={() => setMobileMenuOpen(false)} className="text-[var(--text-secondary)] p-2">
              <X size={24} />
            </button>
          </div>
          <div className="flex-1 p-4 flex flex-col gap-2">
            {navLinks.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                className={({ isActive }) => `
                  p-4 rounded-xl text-[16px] font-medium
                  ${isActive ? 'bg-[var(--accent)] text-white' : 'text-[var(--text-primary)] bg-[var(--bg-surface-hover)]'}
                `}
              >
                {link.label}
              </NavLink>
            ))}

            <div className="mt-8 pt-6 border-t border-[var(--border-color)] flex flex-col gap-6">
              <div className="flex items-center justify-between">
                <span className="text-[15px] font-medium text-[var(--text-primary)]">Role</span>
                <button
                  onClick={toggleRole}
                  className="flex items-center bg-[var(--bg-surface)] rounded-full p-1 border border-[var(--border-color)]"
                >
                  <div className={`px-3 py-1 text-[13px] font-medium rounded-full ${role === 'Viewer' ? 'bg-[var(--accent)] text-white' : 'text-[var(--text-secondary)]'}`}>Viewer</div>
                  <div className={`px-3 py-1 text-[13px] font-medium rounded-full ${role === 'Admin' ? 'bg-[var(--accent)] text-white' : 'text-[var(--text-secondary)]'}`}>Admin</div>
                </button>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-[15px] font-medium text-[var(--text-primary)]">Theme</span>
                <button
                  onClick={toggleTheme}
                  className="w-10 h-10 flex items-center justify-center rounded-full bg-[var(--bg-surface-hover)] text-[var(--text-primary)]"
                >
                  {theme === 'dark' ? <Moon size={20} /> : <Sun size={20} className="text-amber-500 fill-amber-500" />}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Main Content */}
      <main className="flex-1 w-full pb-20 md:pb-8">
        <Outlet />
      </main>
    </div>
  );
}
