import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useStore } from '../store/store.js';

export default function Login() {
  const login = useStore((s) => s.login);
  const navigate = useNavigate();

  const [loginValue, setLoginValue] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const submit = (e) => {
    e.preventDefault();
    if (login(loginValue, password)) {
      navigate('/profile');
    } else {
      setError('Неверный логин или пароль');
    }
  };

  return (
    <div className="card" style={{ maxWidth: 380 }}>
      <h2>Вход</h2>
      <form onSubmit={submit}>
        <p>
          Логин:<br />
          <input value={loginValue} onChange={(e) => setLoginValue(e.target.value)} />
        </p>
        <p>
          Пароль:<br />
          <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} />
        </p>
        {error && <p style={{ color: '#f87171' }}>{error}</p>}
        <button type="submit" className="btn-accent">Войти</button>
      </form>
    </div>
  );
}
