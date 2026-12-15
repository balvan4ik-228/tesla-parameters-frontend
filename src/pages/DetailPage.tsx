import { useCallback, useState } from 'react';
import { Alert } from 'react-bootstrap';
import { useNavigate, useParams, useSearchParams } from 'react-router-dom';
import { useTeslaDispatch, useTeslaSelector } from '../store';
import { defaultTeslaImage, defaultTeslaVideo, teslaMediaUrl } from '../teslaAssets';
import { teslaRequestError } from '../teslaErrors';
import { loadTeslaParameterFeed, setTeslaParameterLike } from '../teslaParameterThunks';
import { useTeslaRequest } from '../useTeslaRequest';

export function DetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [search] = useSearchParams();
  const next = search.get('next') === 'true';
  const dispatch = useTeslaDispatch();
  const driver = useTeslaSelector((state) => state.tesla.driver);
  const start = useCallback(
    () => dispatch(loadTeslaParameterFeed({ id: id === undefined ? undefined : Number(id), next })),
    [dispatch, id, next],
  );
  const { data: parameter, setData, error, setError } = useTeslaRequest(start);

  if (!parameter) {
    return <main className="parameters">{error && <Alert variant="danger" className="m-3">{error}</Alert>}</main>;
  }

  async function toggleLike(id: number, value: 0 | 1) {
    setError('');
    try {
      const result = await dispatch(setTeslaParameterLike({ id, value })).unwrap();
      setData(result);
    } catch (reason) {
      setError(teslaRequestError(reason, 'Не удалось изменить лайк.'));
    }
  }

  const liked = Boolean(driver && parameter.isLiked);
  const description = parameter.shortDescription;
  return (
    <main className="feed">
      <TeslaFeedMedia
        key={parameter.id + ':' + parameter.videoKey}
        imageKey={parameter.imageKey}
        videoKey={parameter.videoKey}
        title={parameter.parameterName}
      />
      {error && <Alert className="tesla-feed-error" variant="danger">{error}</Alert>}
      <div className="feed-side">
        <div className="side-param">
          <span className="side-param-label">Сила тока</span>
          <span className="side-param-value">{parameter.currentA ?? '—'} А</span>
        </div>
        <div className="side-param">
          <span className="side-param-label">Мощность</span>
          <span className="side-param-value">{parameter.powerW ?? '—'} Вт</span>
        </div>
        <button className={'side-like' + (liked ? ' side-liked' : '')} type="button"
          aria-label="Лайк" aria-pressed={liked} disabled={!driver}
          onClick={() => toggleLike(parameter.id, liked ? 0 : 1)}>
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20.5l-7.6-7a4.6 4.6 0 1 1 7.6-5 4.6 4.6 0 1 1 7.6 5z" /></svg>
          <b>{parameter.likesCount ?? 0}</b>
        </button>
        <button className="side-next" type="button"
          onClick={() => navigate('/detail/' + parameter.id + '?next=true')}>
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 6l6 6-6 6" /></svg>
          <b>Далее</b>
        </button>
      </div>
      <div className="feed-overlay">
        <h1 className="feed-title">{parameter.parameterName}</h1>
        {description && (
          <details className="feed-description">
            <summary>
              <span className="desc-preview">{description}</span>
              <span className="desc-more">Ещё</span>
              <span className="desc-less">Свернуть</span>
            </summary>
            <p className="desc-full">{description}</p>
          </details>
        )}
      </div>
    </main>
  );
}

function TeslaFeedMedia({ imageKey, videoKey, title }: { imageKey: string; videoKey: string; title: string }) {
  const [video, setVideo] = useState(teslaMediaUrl(videoKey, defaultTeslaVideo));
  const poster = teslaMediaUrl(imageKey, defaultTeslaImage);

  if (!video) {
    return <img className="feed-image" src={poster} alt={title} onError={({ currentTarget }) => {
      if (!currentTarget.getAttribute('src')?.endsWith('/default.jpg')) currentTarget.src = defaultTeslaImage;
    }} />;
  }

  return <video key={video} className="feed-video" src={video} poster={poster}
    aria-label={title} autoPlay muted loop playsInline
    onError={() => setVideo(video === defaultTeslaVideo ? '' : defaultTeslaVideo)} />;
}
