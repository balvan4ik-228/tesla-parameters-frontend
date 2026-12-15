import { Spinner } from 'react-bootstrap';
import { BrowserRouter, HashRouter, Navigate, Route, Routes } from 'react-router-dom';
import { InstallTeslaApp } from './components/InstallTeslaApp';
import { TabBar } from './components/TabBar';
import { pagesMockOnly } from './deployment';
import { AddTeslaParameterPage } from './pages/AddTeslaParameterPage';
import { DetailPage } from './pages/DetailPage';
import { GridPage } from './pages/GridPage';
import { LoginPage } from './pages/LoginPage';
import { useTeslaSelector } from './store';

const Router = pagesMockOnly ? HashRouter : BrowserRouter;
const home = pagesMockOnly ? '/grid' : '/detail';

function App() {
  const { driver, driverRequest, parameterRequests } = useTeslaSelector((state) => state.tesla);
  const busy = driverRequest || parameterRequests > 0;

  return (
    <Router>
      <div className="screen-container" aria-busy={busy}>
        <div className="tesla-screen-content" inert={busy}>
          <Routes key={driver?.id ?? 'guest'}>
            <Route path="/" element={<Navigate to={home} replace />} />
            <Route path="/detail" element={<DetailPage />} />
            <Route path="/detail/:id" element={<DetailPage />} />
            <Route path="/grid" element={<GridPage />} />
            {!pagesMockOnly && (
              <>
                <Route path="/add" element={driver ? <AddTeslaParameterPage /> : <Navigate to="/login" replace />} />
                <Route path="/login" element={driver ? <Navigate to="/grid" replace /> : <LoginPage />} />
              </>
            )}
            <Route path="*" element={<Navigate to={home} replace />} />
          </Routes>
          <TabBar />
          {pagesMockOnly && <InstallTeslaApp />}
        </div>
        {busy && (
          <div className="tesla-loading" role="status">
            <Spinner animation="border" variant="primary" />
            <span className="visually-hidden">Выполняется запрос</span>
          </div>
        )}
      </div>
    </Router>
  );
}

export default App;
