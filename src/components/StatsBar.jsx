export default function StatsBar({ total, watching, favorites, onLogout }) {
  return (
    <div className="stats">
      <span className="stat-chip">Всего: <b>{total}</b></span>
      <span className="stat-chip">Смотрю: <b>{watching}</b></span>
      <span className="stat-chip">Избранных: <b>{favorites}</b></span>
      <button onClick={onLogout}>Выйти</button>
    </div>
  );
}
