import { useCallback } from 'react';
import type { FormEvent } from 'react';
import { Alert, Button, Form } from 'react-bootstrap';
import { useNavigate } from 'react-router-dom';
import { useTeslaDispatch } from '../store';
import { defaultTeslaImage, defaultTeslaVideo, teslaMediaUrl } from '../teslaAssets';
import { teslaRequestError } from '../teslaErrors';
import {
  createTeslaParameterDraft, loadTeslaParameterDraft, publishTeslaParameter,
} from '../teslaParameterThunks';
import { useTeslaRequest } from '../useTeslaRequest';

export function AddTeslaParameterPage() {
  const dispatch = useTeslaDispatch();
  const navigate = useNavigate();
  const start = useCallback(() => dispatch(loadTeslaParameterDraft()), [dispatch]);
  const { data: draft, setData, error, setError } = useTeslaRequest(start);

  async function create(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const fields = new FormData(event.currentTarget);
    const parameterName = String(fields.get('parameterName') ?? '').trim();
    const image = fields.get('image');
    const video = fields.get('video');
    if (!parameterName || !(image instanceof File) || !image.size || !(video instanceof File) || !video.size) {
      setError('Укажи название и выбери фото и видео.');
      return;
    }
    setError('');
    try {
      const result = await dispatch(createTeslaParameterDraft({ parameterName, image, video })).unwrap();
      setData(result);
    } catch (reason) {
      setError(teslaRequestError(reason, 'Не удалось сохранить черновик.'));
    }
  }

  async function publish(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!draft) return;
    const fields = new FormData(event.currentTarget);
    const shortDescription = String(fields.get('shortDescription') ?? '').trim();
    if (!shortDescription) {
      setError('Заполни описание параметра.');
      return;
    }
    setError('');
    try {
      const published = await dispatch(publishTeslaParameter({
        id: draft.id,
        values: {
          shortDescription,
          currentA: Number(fields.get('currentA')),
          powerW: Number(fields.get('powerW')),
        },
      })).unwrap();
      navigate('/detail/' + published.id, { replace: true });
    } catch (reason) {
      setError(teslaRequestError(reason, 'Не удалось опубликовать параметр.'));
    }
  }

  return (
    <main className="parameters tesla-form-page">
      <h1 className="page-title">Добавление параметра</h1>
      {error && <Alert className="mx-3" variant="danger">{error}</Alert>}
      {draft === null && (
        <Form className="tesla-form" onSubmit={create}>
          <Form.Group controlId="tesla-image">
            <Form.Label>Фотография</Form.Label>
            <Form.Control type="file" name="image" accept=".jpg,.jpeg,.png,.webp" required />
          </Form.Group>
          <Form.Group controlId="tesla-video">
            <Form.Label>Видео</Form.Label>
            <Form.Control type="file" name="video" accept=".mp4,.webm" required />
          </Form.Group>
          <Form.Group controlId="tesla-parameter-name">
            <Form.Label>Название</Form.Label>
            <Form.Control name="parameterName" maxLength={100} required />
          </Form.Group>
          <Button className="wide-button" type="submit">Далее</Button>
        </Form>
      )}
      {draft && (
        <Form className="tesla-form" onSubmit={publish}>
          <h2 className="h5">{draft.parameterName}</h2>
          <img className="tesla-draft-media" alt={draft.parameterName}
            src={teslaMediaUrl(draft.imageKey, defaultTeslaImage)}
            onError={({ currentTarget }) => {
              if (!currentTarget.getAttribute('src')?.endsWith('/default.jpg')) currentTarget.src = defaultTeslaImage;
            }} />
          <video className="tesla-draft-media" controls preload="metadata"
            src={teslaMediaUrl(draft.videoKey, defaultTeslaVideo)}
            onError={({ currentTarget }) => {
              if (!currentTarget.getAttribute('src')?.endsWith('/default.mp4')) currentTarget.src = defaultTeslaVideo;
            }} />
          <Form.Group controlId="tesla-description">
            <Form.Label>Краткое описание</Form.Label>
            <Form.Control as="textarea" name="shortDescription" defaultValue={draft.shortDescription ?? ''}
              rows={3} maxLength={1000} required />
          </Form.Group>
          <Form.Group controlId="tesla-current">
            <Form.Label>Сила тока, А</Form.Label>
            <Form.Control type="number" name="currentA" min={0} max={9999.9} step={0.1}
              defaultValue={draft.currentA ?? ''} required />
          </Form.Group>
          <Form.Group controlId="tesla-power">
            <Form.Label>Мощность, Вт</Form.Label>
            <Form.Control type="number" name="powerW" min={0} max={2147483647} step={1}
              defaultValue={draft.powerW ?? ''} required />
          </Form.Group>
          <Button className="wide-button" type="submit">Опубликовать</Button>
        </Form>
      )}
    </main>
  );
}
