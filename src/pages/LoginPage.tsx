import { useState } from 'react';
import type { FormEvent } from 'react';
import axios, { isAxiosError } from 'axios';
import { Alert, Button, Form } from 'react-bootstrap';
import { useNavigate } from 'react-router-dom';
import { setDriverRequest, setTeslaDriver, useTeslaDispatch } from '../store';
import type { TeslaDriver } from '../store';
import { teslaRequestError } from '../teslaErrors';

export function LoginPage() {
  const dispatch = useTeslaDispatch();
  const navigate = useNavigate();
  const [error, setError] = useState('');

  async function login(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const fields = new FormData(event.currentTarget);
    setError('');
    dispatch(setDriverRequest(true));
    try {
      const { data } = await axios.post<TeslaDriver>('/api/drivers/login', {
        login: String(fields.get('login') ?? '').trim(),
        password: String(fields.get('password') ?? ''),
      }, { withCredentials: true, timeout: 6000 });
      dispatch(setTeslaDriver(data));
      navigate('/grid', { replace: true });
    } catch (reason) {
      setError(isAxiosError(reason) && reason.response?.status === 401
        ? 'Проверь логин и пароль.'
        : teslaRequestError(reason, 'Не удалось войти.'));
    } finally {
      dispatch(setDriverRequest(false));
    }
  }

  return (
    <main className="parameters tesla-form-page">
      <h1 className="page-title">Вход</h1>
      <Form className="tesla-form" onSubmit={login}>
        {error && <Alert variant="danger">{error}</Alert>}
        <Form.Group controlId="tesla-driver-login">
          <Form.Label>Логин</Form.Label>
          <Form.Control name="login" autoComplete="username" required />
        </Form.Group>
        <Form.Group controlId="tesla-driver-password">
          <Form.Label>Пароль</Form.Label>
          <Form.Control type="password" name="password" autoComplete="current-password" required />
        </Form.Group>
        <Button type="submit" className="wide-button">Войти</Button>
      </Form>
    </main>
  );
}
