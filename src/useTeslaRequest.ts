import { useEffect, useState } from 'react';
import { teslaRequestError } from './teslaErrors';

interface TeslaRequest<T> {
  abort: () => void;
  unwrap: () => Promise<T>;
}

export function useTeslaRequest<T>(start: () => TeslaRequest<T>) {
  const [data, setData] = useState<T>();
  const [error, setError] = useState('');
  useEffect(() => {
    let active = true;
    const request = start();
    void request.unwrap().then(
      (result) => {
        if (!active) return;
        setData(result);
        setError('');
      },
      (reason: unknown) => {
        if (!active) return;
        setData(undefined);
        setError(teslaRequestError(reason, 'Запрос не выполнен.'));
      },
    );
    return () => {
      active = false;
      request.abort();
    };
  }, [start]);
  return { data, setData, error, setError };
}
