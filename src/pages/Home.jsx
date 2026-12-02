import { Link } from 'react-router-dom';

export default function Home() {
  return (
    <div>
      <h2>Добро пожаловать в Кинотеку!</h2>
      <p className="muted">
        Личный трекер фильмов и сериалов: отмечайте, что смотрите, ведите прогресс
        по сериям и ставьте оценки от 1 до 10.
      </p>
      <p>
        <Link to="/login">Войти</Link> или перейти в <Link to="/profile">Личный кабинет</Link>
      </p>
    </div>
  );
}
