import { useState } from 'react';
import axios, { isAxiosError } from 'axios';
import { Alert } from 'react-bootstrap';
import { NavLink, useNavigate } from 'react-router-dom';
import { pagesMockOnly } from '../deployment';
import { clearTeslaDriver, setDriverRequest, useTeslaDispatch, useTeslaSelector } from '../store';
import { teslaRequestError } from '../teslaErrors';

const tabClass = ({ isActive }: { isActive: boolean }) => isActive ? 'tab tab-active' : 'tab';

const icons = {
  feed: <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 5h16v14H4z M10 9l5 3-5 3z" /></svg>,
  add: <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 5v14M5 12h14" /></svg>,
  grid: <svg viewBox="0 0 24 24" aria-hidden="true"><rect x="4" y="4" width="6" height="6" /><rect x="14" y="4" width="6" height="6" /><rect x="4" y="14" width="6" height="6" /><rect x="14" y="14" width="6" height="6" /></svg>,
  driver: <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" /><circle cx="12" cy="7" r="4" /></svg>,
};

export function TabBar() {
  const dispatch = useTeslaDispatch();
  const driver = useTeslaSelector((state) => state.tesla.driver);
  const navigate = useNavigate();
  const [error, setError] = useState('');

  async function logout() {
    setError('');
    dispatch(setDriverRequest(true));
    try {
      await axios.post('/api/drivers/logout', undefined, { withCredentials: true, timeout: 6000 });
      dispatch(clearTeslaDriver());
      navigate('/grid');
    } catch (reason) {
      if (isAxiosError(reason) && reason.response?.status === 401) {
        dispatch(clearTeslaDriver());
        navigate('/grid');
      } else {
        setError(teslaRequestError(reason, 'Не удалось выйти из аккаунта.'));
      }
    } finally {
      dispatch(setDriverRequest(false));
    }
  }

  return (
    <>
      {error && <Alert className="tesla-tab-error" variant="danger" dismissible onClose={() => setError('')}>{error}</Alert>}
      <nav className="tabbar" aria-label="Основные страницы">
        <NavLink className={tabClass} to="/detail">{icons.feed}<span>Лента</span></NavLink>
        {!pagesMockOnly && (driver
          ? <NavLink className={tabClass} to="/add">{icons.add}<span>Добавление</span></NavLink>
          : <button className="tab" type="button" disabled>{icons.add}<span>Добавление</span></button>)}
        <NavLink className={tabClass} to="/grid">{icons.grid}<span>Плитка</span></NavLink>
        {!pagesMockOnly && (driver
          ? <button className="tab" type="button" onClick={logout}>{icons.driver}<span>Выход</span></button>
          : <NavLink className={tabClass} to="/login">{icons.driver}<span>Вход</span></NavLink>)}
      </nav>
    </>
  );
}
