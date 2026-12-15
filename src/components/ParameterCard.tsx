import { Link } from 'react-router-dom';
import { Button } from 'react-bootstrap';
import type { TeslaParameterResponse } from '../api/tesla-parameters.generated';
import { defaultTeslaImage, teslaMediaUrl } from '../teslaAssets';

interface Props {
  parameter: TeslaParameterResponse;
  onDelete?: (id: number) => void;
}

export function ParameterCard({ parameter, onDelete }: Props) {
  return (
    <article className="parameter-card">
      <Link className="parameter-card-link" to={'/detail/' + parameter.id}>
        <img
          className="parameter-card-image"
          src={teslaMediaUrl(parameter.imageKey, defaultTeslaImage)}
          alt={parameter.parameterName}
          onError={({ currentTarget }) => {
            if (!currentTarget.getAttribute('src')?.endsWith('/default.jpg')) {
              currentTarget.src = defaultTeslaImage;
            }
          }}
        />
        <h2 className="parameter-card-title">{parameter.parameterName}</h2>
        <span className="parameter-card-likes">
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20.5l-7.6-7a4.6 4.6 0 1 1 7.6-5 4.6 4.6 0 1 1 7.6 5z" /></svg>
          <span aria-label="Количество лайков">{parameter.likesCount ?? 0}</span>
        </span>
      </Link>
      {onDelete && (
        <Button className="tesla-card-delete" size="sm" variant="outline-danger"
          onClick={() => onDelete(parameter.id)}>
          Удалить
        </Button>
      )}
    </article>
  );
}
