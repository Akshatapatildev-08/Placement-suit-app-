import { NavLink, Outlet, useLocation } from 'react-router-dom';
import { usePlatform } from '../core/state/platformState.js';

const NAV_ITEMS = [
  { to: '/', label: 'Home' },
  { to: '/jobs', label: 'Jobs' },
  { to: '/analyze', label: 'Analyze' },
  { to: '/resume', label: 'Resume' },
  { to: '/applications', label: 'Applications' },
  { to: '/dashboard', label: 'Dashboard' },
  { to: '/settings', label: 'Settings' },
  { to: '/proof', label: 'Proof' },
];

export default function AppShell() {
  const { state } = usePlatform();
  const location = useLocation();
  const pageLabel = NAV_ITEMS.find((item) => item.to === location.pathname)?.label || 'Home';

  return (
    <div className="suite-shell">
      <div className="suite-layout">
        <aside className="suite-sidebar">
          <div className="suite-brand">
            <h1>Placement Suite</h1>
            <p>Unified placement pipeline</p>
          </div>
          <nav className="suite-nav">
            {NAV_ITEMS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) => `suite-nav__link${isActive ? ' suite-nav__link--active' : ''}`}
              >
                {item.label}
              </NavLink>
            ))}
          </nav>
        </aside>

        <div className="suite-main">
          <header className="suite-header">
            <div className="suite-header__top">
              <div>
                <p className="suite-header__eyebrow">Workspace</p>
                <h2>{pageLabel}</h2>
              </div>
              <div className="suite-status">
                <span className="pill pill--score">Placement Score {state.readinessScore}</span>
                <span className="pill">Active: {pageLabel}</span>
              </div>
            </div>
          </header>

          <main className="suite-content">
            <Outlet />
          </main>
        </div>
      </div>
    </div>
  );
}
