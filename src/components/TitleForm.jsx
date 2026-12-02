import { useState } from 'react';

const EMPTY = { title: '', type: 'film', genres: '', status: 'watching', season: 1, episode: 1, rating: 0 };

export default function TitleForm({ editing, onSave, onCancel }) {
  const [form, setForm] = useState(
    editing
      ? {
          title: editing.title,
          type: editing.type,
          genres: editing.genres.join(', '),
          status: editing.status,
          season: editing.season,
          episode: editing.episode,
          rating: editing.rating,
        }
      : EMPTY
  );

  const submit = () => {
    const title = form.title.trim();
    if (!title) {
      alert('Введите название!');
      return;
    }
    const genres = form.genres.split(',').map((g) => g.trim()).filter((g) => g.length > 0);
    onSave({
      title,
      type: form.type,
      genres,
      status: form.status,
      season: form.type === 'series' ? Number(form.season) : 0,
      episode: form.type === 'series' ? Number(form.episode) : 0,
      rating: form.status === 'watched' ? Number(form.rating) : 0,
    });
  };

  return (
    <div className="card" style={{ marginBottom: 15 }}>
      <h3>{editing ? 'Редактирование' : 'Новая запись'}</h3>

      <p>
        Название:<br />
        <input value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} />
      </p>
      <p>
        Тип:{' '}
        <select value={form.type} onChange={(e) => setForm({ ...form, type: e.target.value })}>
          <option value="film">Фильм</option>
          <option value="series">Сериал</option>
        </select>
      </p>
      <p>
        Жанры (через запятую):<br />
        <input value={form.genres} onChange={(e) => setForm({ ...form, genres: e.target.value })} />
      </p>
      <p>
        Статус:{' '}
        <select value={form.status} onChange={(e) => setForm({ ...form, status: e.target.value })}>
          <option value="watching">Смотрю</option>
          <option value="watched">Посмотрел</option>
          <option value="dropped">Брошено</option>
        </select>
      </p>
      {form.type === 'series' && (
        <>
          <p>Сезон: <input type="number" value={form.season} onChange={(e) => setForm({ ...form, season: e.target.value })} /></p>
          <p>Серия: <input type="number" value={form.episode} onChange={(e) => setForm({ ...form, episode: e.target.value })} /></p>
        </>
      )}
      {form.status === 'watched' && (
        <p>
          Оценка (1–10):{' '}
          <input type="number" min="1" max="10" value={form.rating} onChange={(e) => setForm({ ...form, rating: e.target.value })} />
        </p>
      )}

      <button className="btn-accent" onClick={submit}>Сохранить</button>
      <button onClick={onCancel}>Отмена</button>
    </div>
  );
}
