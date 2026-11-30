import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { mockParameters } from '../mock';
import { ParameterCard } from '../components/ParameterCard';

export function GridPage() {
  const navigate = useNavigate();
  const [minCurrent, setMinCurrent] = useState(0);
  const [maxCurrent, setMaxCurrent] = useState(60);

  const filtered = mockParameters.filter(p =>
    p.currentA >= minCurrent && p.currentA <= maxCurrent
  );

  return (
    <main className="parameters">
      <h1 className="page-title">Параметры потребления</h1>

      <div className="filter">
        <div className="filter-head">
          <span className="filter-title">Сила тока, А</span>
          <span className="filter-range">от {minCurrent} до {maxCurrent}</span>
        </div>

        <div className="slider-pair">
          <input className="slider" type="range" min="0" max="60" step="0.5" value={minCurrent}
                 onChange={(e) => setMinCurrent(Number(e.target.value))} />
          <input className="slider" type="range" min="0" max="60" step="0.5" value={maxCurrent}
                 onChange={(e) => setMaxCurrent(Number(e.target.value))} />
        </div>

        <div className="slider-scale">
          <span>0</span><span>60</span>
        </div>

        <button className="wide-button" type="button">Показать</button>
      </div>

      <div className="parameter-grid">
        {filtered.map(param => (
          <ParameterCard
            key={param.id}
            parameter={param}
            onClick={() => navigate(`/detail/${param.id}`)}
          />
        ))}
        {filtered.length === 0 && <p className="parameters-empty">В выбранном диапазоне силы тока параметров нет.</p>}
      </div>
    </main>
  );
}
