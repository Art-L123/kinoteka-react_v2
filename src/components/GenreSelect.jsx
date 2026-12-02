import { ALL_GENRES } from '../data/titles.js';

export default function GenreSelect({ value, onChange }) {
  return (
    <select value={value} onChange={(e) => onChange(e.target.value)}>
      <option value="все">Все жанры</option>
      {ALL_GENRES.map((g) => (
        <option key={g} value={g}>{g}</option>
      ))}
    </select>
  );
}
