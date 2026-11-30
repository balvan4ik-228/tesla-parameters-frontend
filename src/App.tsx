import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { GridPage } from './pages/GridPage';
import { DetailPage } from './pages/DetailPage';
import { StubPage } from './pages/StubPage'; // <-- Импорт заглушки
import { TabBar } from './components/TabBar';

function App() {
  return (
    <BrowserRouter>
      <div className="screen-container">
        <Routes>
          <Route path="/" element={<Navigate to="/detail/1" replace />} />
          <Route path="/grid" element={<GridPage />} />
          <Route path="/detail/:id" element={<DetailPage />} />

          {/* Новые маршруты-заглушки */}
          <Route path="/add" element={<StubPage />} />
          <Route path="/login" element={<StubPage />} />
        </Routes>
        <TabBar />
      </div>
    </BrowserRouter>
  );
}
export default App;
