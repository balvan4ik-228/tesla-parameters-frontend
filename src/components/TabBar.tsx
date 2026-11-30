import { useLocation, useNavigate } from 'react-router-dom';

export function TabBar() {
  const navigate = useNavigate();
  const location = useLocation();

  const isFeed = location.pathname.includes('/detail');
  const isGrid = location.pathname === '/grid';
  const isAdd = location.pathname === '/add';
  const isLogin = location.pathname === '/login';

  return (
    <nav className="tabbar">
      {/* 1. Лента */}
      <div className={`tab ${isFeed ? 'tab-active' : ''}`} onClick={() => navigate('/detail/1')}>
        <svg viewBox="0 0 24 24"><path d="M4 5h16v14H4z"/><path d="M10 9l5 3-5 3z"/></svg>
        <span>Лента</span>
      </div>

      {/* 2. Добавление */}
      <div className={`tab ${isAdd ? 'tab-active' : ''}`} onClick={() => navigate('/add')}>
        <svg viewBox="0 0 24 24"><path d="M12 5v14M5 12h14"/></svg>
        <span>Добавление</span>
      </div>

      {/* 3. Плитка */}
      <div className={`tab ${isGrid ? 'tab-active' : ''}`} onClick={() => navigate('/grid')}>
        <svg viewBox="0 0 24 24"><rect x="4" y="4" width="6" height="6"/><rect x="14" y="4" width="6" height="6"/><rect x="4" y="14" width="6" height="6"/><rect x="14" y="14" width="6" height="6"/></svg>
        <span>Плитка</span>
      </div>

      {/* 4. Вход */}
      <div className={`tab ${isLogin ? 'tab-active' : ''}`} onClick={() => navigate('/login')}>
        <svg viewBox="0 0 24 24"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>
        <span>Вход</span>
      </div>
    </nav>
  );
}
