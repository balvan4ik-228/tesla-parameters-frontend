import type { TeslaParameter } from '../mock';

interface Props {
  parameter: TeslaParameter;
  onClick: () => void;
}

export function ParameterCard({ parameter, onClick }: Props) {
  return (
    <div className="parameter-card" onClick={onClick} style={{ cursor: 'pointer' }}>
      <div className="parameter-card-link">
        <img className="parameter-card-image" src={parameter.imageUrl || '/default.jpg'} alt={parameter.parameterName} />
        <h2 className="parameter-card-title">{parameter.parameterName}</h2>
        <span className="parameter-card-likes">
          <svg viewBox="0 0 24 24"><path d="M12 20.5l-7.6-7a4.6 4.6 0 1 1 7.6-5 4.6 4.6 0 1 1 7.6 5z"/></svg>
          {parameter.id}
        </span>
      </div>
      {/* Кнопка удаления — визуальная заглушка для 5 лабы */}
      <div className="parameter-card-delete" onClick={(e) => e.stopPropagation()}>
        <button aria-label="Удалить">
          <svg viewBox="0 0 24 24"><path d="M4 7h16 M9 7V4h6v3 M6 7l1 13h10l1-13"/></svg>
        </button>
      </div>
    </div>
  );
}
