import { getTodayLabel } from '../utils/date';

export default function Header() {
  return (
    <header className="header">
      <div className="container header__inner">
        <div className="header__brand">
          <div className="header__logo" aria-hidden="true">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
              <path d="M9 11l3 3 8-8" />
              <path d="M20 12v6a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h9" />
            </svg>
          </div>
          <div>
            <h1 className="header__title">TaskFlow</h1>
            <p className="header__subtitle">Welcome back — let&apos;s get things done.</p>
          </div>
        </div>
        <p className="header__date">{getTodayLabel()}</p>
      </div>
    </header>
  );
}
