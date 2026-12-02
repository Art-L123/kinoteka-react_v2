import GenreSelect from './GenreSelect.jsx';

export default function FiltersPanel({
  search,
  onSearchChange,
  genre,
  onGenreChange,
  onlyFavorite,
  onOnlyFavoriteChange,
  sortAlpha,
  onSortAlphaChange,
  onAdd,
}) {
  return (
    <div className="toolbar">
      <input
        placeholder="Поиск по названию..."
        value={search}
        onChange={(e) => onSearchChange(e.target.value)}
      />
      <GenreSelect value={genre} onChange={onGenreChange} />
      <label>
        <input
          type="checkbox"
          checked={onlyFavorite}
          onChange={(e) => onOnlyFavoriteChange(e.target.checked)}
        />
        Только избранное
      </label>
      <label>
        <input
          type="checkbox"
          checked={sortAlpha}
          onChange={(e) => onSortAlphaChange(e.target.checked)}
        />
        По алфавиту
      </label>
      <button className="btn-accent" onClick={onAdd}>+ Добавить</button>
    </div>
  );
}
