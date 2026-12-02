import { NavLink } from 'react-router-dom';

export default function Navbar() {
  return (
    <nav>
      <NavLink to="/">Главная</NavLink>
      <NavLink to="/login">Войти</NavLink>
      <NavLink to="/profile">Личный кабинет</NavLink>
    </nav>
  );
}
