import StarRating from './StarRating.jsx';

const STATUS_TEXT = { watching: 'Смотрю', watched: 'Посмотрел', dropped: 'Брошено' };

export default function TitleCard({ item, onToggleFavorite, onEdit, onDelete, onEpisodeChange, onRating }) {
  return (
    <div className="card">
      <div>
        <b>{item.title}</b>
        <span className="muted">
          {' '}({item.type === 'film' ? 'фильм' : 'сериал'} · {item.genres.join(', ')})
        </span>
        {item.isFavorite && <span className="fav-star">★</span>}
      </div>
      <div style={{ marginTop: 4 }}>
        Статус: {STATUS_TEXT[item.status]}
        {item.type === 'series' && (
          <>
            {' '}· {item.season} сезон, {item.episode} серия{' '}
            <button onClick={() => onEpisodeChange(1)}>+ серия</button>
            <button onClick={() => onEpisodeChange(-1)}>− серия</button>
          </>
        )}
      </div>
      {item.status === 'watched' && (
        <div style={{ marginTop: 4 }}>
          Оценка: <StarRating value={item.rating} onSelect={onRating} />
        </div>
      )}
      <div style={{ marginTop: 8 }}>
        <button onClick={onToggleFavorite}>
          {item.isFavorite ? 'Убрать из избранного' : 'В избранное ☆'}
        </button>
        <button onClick={onEdit}>Изменить</button>
        <button className="btn-danger" onClick={onDelete}>Удалить</button>
      </div>
    </div>
  );
}
