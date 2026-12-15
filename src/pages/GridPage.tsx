import { useCallback } from 'react';
import { Alert, Button, Form } from 'react-bootstrap';
import { ParameterCard } from '../components/ParameterCard';
import {
  applyTeslaCurrentRange, setTeslaCurrentRange, useTeslaDispatch, useTeslaSelector,
} from '../store';
import { deleteTeslaParameter, loadTeslaParameterGrid } from '../teslaParameterThunks';
import { teslaRequestError } from '../teslaErrors';
import { useTeslaRequest } from '../useTeslaRequest';

export function GridPage() {
  const dispatch = useTeslaDispatch();
  const { driver, currentRange, appliedCurrentRange } = useTeslaSelector((state) => state.tesla);
  const { minCurrent, maxCurrent } = currentRange;
  const start = useCallback(
    () => dispatch(loadTeslaParameterGrid(appliedCurrentRange)),
    [dispatch, appliedCurrentRange],
  );
  const { data, setData, error, setError } = useTeslaRequest(start);

  async function remove(id: number) {
    setError('');
    try {
      await dispatch(deleteTeslaParameter(id)).unwrap();
      setData((parameters) => parameters?.filter((parameter) => parameter.id !== id));
    } catch (reason) {
      setError(teslaRequestError(reason, 'Не удалось удалить параметр.'));
    }
  }

  return (
    <main className="parameters">
      <h1 className="page-title">Параметры потребления</h1>
      <Form className="filter" onSubmit={(event) => {
        event.preventDefault();
        dispatch(applyTeslaCurrentRange());
      }}>
        <div className="filter-head">
          <span className="filter-title">Сила тока, А</span>
          <span className="filter-range">от {minCurrent} до {maxCurrent}</span>
        </div>
        <div className="slider-pair">
          <Form.Range min={0} max={60} step={0.5} value={minCurrent} aria-label="Минимальная сила тока"
            onChange={(event) => dispatch(setTeslaCurrentRange({
              minCurrent: Math.min(Number(event.currentTarget.value), maxCurrent), maxCurrent,
            }))} />
          <Form.Range min={0} max={60} step={0.5} value={maxCurrent} aria-label="Максимальная сила тока"
            onChange={(event) => dispatch(setTeslaCurrentRange({
              minCurrent, maxCurrent: Math.max(Number(event.currentTarget.value), minCurrent),
            }))} />
        </div>
        <div className="slider-scale"><span>0</span><span>60</span></div>
        <Button className="wide-button" type="submit">Показать</Button>
      </Form>
      {error && <Alert className="mx-3 mt-3" variant="danger">{error}</Alert>}
      {data?.length === 0 && <p className="mx-3 mt-3">В этом диапазоне параметров нет.</p>}
      <div className="parameter-grid">
        {data?.map((parameter) => (
          <ParameterCard key={parameter.id} parameter={parameter}
            onDelete={driver && parameter.isOwner ? remove : undefined} />
        ))}
      </div>
    </main>
  );
}
