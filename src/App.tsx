import { Spinner } from 'react-bootstrap';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { TabBar } from './components/TabBar';
import { AddTeslaParameterPage } from './pages/AddTeslaParameterPage';
import { DetailPage } from './pages/DetailPage';
import { GridPage } from './pages/GridPage';
import { LoginPage } from './pages/LoginPage';
import { useTeslaSelector } from './store';

function App() {
  const { driver, driverRequest, parameterRequests } = useTeslaSelector((state) => state.tesla);
  const busy = driverRequest || parameterRequests > 0;

  return (
    <BrowserRouter>
      <div className="screen-container" aria-busy={busy}>
        <div className="tesla-screen-content" inert={busy}>
          <Routes key={driver?.id ?? 'guest'}>
            <Route path="/" element={<Navigate to="/detail" replace />} />
            <Route path="/detail" element={<DetailPage />} />
            <Route path="/detail/:id" element={<DetailPage />} />
            <Route path="/grid" element={<GridPage />} />
            <Route path="/add" element={driver ? <AddTeslaParameterPage /> : <Navigate to="/login" replace />} />
            <Route path="/login" element={driver ? <Navigate to="/grid" replace /> : <LoginPage />} />
            <Route path="*" element={<Navigate to="/detail" replace />} />
          </Routes>
          <TabBar />
        </div>
        {busy && (
          <div className="tesla-loading" role="status">
            <Spinner animation="border" variant="primary" />
            <span className="visually-hidden">Выполняется запрос</span>
          </div>
        )}
      </div>
    </BrowserRouter>
  );
}

export default App;
