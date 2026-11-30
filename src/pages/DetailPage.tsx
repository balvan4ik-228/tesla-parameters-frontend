import { useParams, useNavigate } from 'react-router-dom';
import { mockParameters } from '../mock';
import { useEffect } from 'react';

export function DetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const currentIndex = mockParameters.findIndex(p => p.id === Number(id));
  const parameter = mockParameters[currentIndex];

  useEffect(() => {
    if (!parameter && mockParameters.length > 0) {
      navigate(`/detail/${mockParameters[0].id}`, { replace: true });
    }
  }, [parameter, navigate]);

  if (!parameter) return null;
  const isLast = currentIndex === mockParameters.length - 1;

  const handleNext = () => {
    if (!isLast) navigate(`/detail/${mockParameters[currentIndex + 1].id}`);
  };

  return (
    <main className="feed">
      <img className="feed-image" src={parameter.imageUrl || '/default.jpg'} alt={parameter.parameterName} />

      <div className="feed-side">
        <div className="side-param">
          <span className="side-param-label">Сила тока</span>
          <span className="side-param-value">{parameter.currentA} А</span>
        </div>
        <div className="side-param">
          <span className="side-param-label">Мощность</span>
          <span className="side-param-value">{parameter.powerW} Вт</span>
        </div>

        <span className="side-like">
          <svg viewBox="0 0 24 24"><path d="M12 20.5l-7.6-7a4.6 4.6 0 1 1 7.6-5 4.6 4.6 0 1 1 7.6 5z"/></svg>
          <b>{parameter.id}</b> {/* Лайки для заглушки */}
        </span>

        <a className="side-next" onClick={handleNext} style={{ opacity: isLast ? 0.5 : 1 }}>
          <svg viewBox="0 0 24 24"><path d="M9 6l6 6-6 6"/></svg>
          <b>Далее</b>
        </a>
      </div>

      <div className="feed-overlay">
        <h1 className="feed-title">{parameter.parameterName}</h1>
        <details className="feed-description">
          <summary>
            <span className="desc-preview">{parameter.shortDescription}</span>
            <span className="desc-more">Ещё</span>
            <span className="desc-less">Свернуть</span>
          </summary>
          <p className="desc-full">{parameter.shortDescription}</p>
        </details>
      </div>
    </main>
  );
}
