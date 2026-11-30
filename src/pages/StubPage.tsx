import { useLocation } from 'react-router-dom';

export function StubPage() {
  const location = useLocation();
  const isAdd = location.pathname === '/add';

  return (
    <main className="parameters" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', height: '100%', padding: '20px', textAlign: 'center' }}>
      <h2 className="page-title" style={{ padding: 0, marginBottom: '20px' }}>
        {isAdd ? 'Добавление параметра' : 'Вход в систему'}
      </h2>
      <p style={{ color: '#5C5E62' }}>
        Этот раздел появится в 6-й лабораторной работе, когда мы подключим Redux, Axios и бэкенд.
      </p>
    </main>
  );
}
