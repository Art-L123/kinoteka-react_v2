import { useState, useMemo } from 'react';
import { Navigate } from 'react-router-dom';
import { useStore } from '../store/store.js';
import {
  useTitles,
  useAddTitle,
  useUpdateTitle,
  useRemoveTitle,
  useToggleFavorite,
  useChangeEpisode,
  useSetRating,
} from '../hooks/useTitles.js';
import { useDebounce } from '../hooks/useDebounce.js';
import StatsBar from '../components/StatsBar.jsx';
import FiltersPanel from '../components/FiltersPanel.jsx';
import TitleForm from '../components/TitleForm.jsx';
import TitleCard from '../components/TitleCard.jsx';
import EmptyState from '../components/EmptyState.jsx';

export default function Profile() {
  const isAuthenticated = useStore((s) => s.isAuthenticated);
  const logout = useStore((s) => s.logout);

  const { data: titles = [], isLoading } = useTitles();
  const addTitle = useAddTitle();
  const updateTitle = useUpdateTitle();
  const removeTitle = useRemoveTitle();
  const toggleFavorite = useToggleFavorite();
  const changeEpisode = useChangeEpisode();
  const setRating = useSetRating();

  const [search, setSearch] = useState('');
  const debouncedSearch = useDebounce(search);
  const [genreFilter, setGenreFilter] = useState('все');
  const [onlyFavorite, setOnlyFavorite] = useState(false);
  const [sortAlpha, setSortAlpha] = useState(false);

  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);

  const filtered = useMemo(() => {
    let list = titles.filter((item) => {
      const bySearch = item.title.toLowerCase().includes(debouncedSearch.trim().toLowerCase());
      const byGenre = genreFilter === 'все' || item.genres.includes(genreFilter);
      const byFavorite = !onlyFavorite || item.isFavorite;
      return bySearch && byGenre && byFavorite;
    });
    if (sortAlpha) {
      list = [...list].sort((a, b) => a.title.localeCompare(b.title, 'ru'));
    }
    return list;
  }, [titles, debouncedSearch, genreFilter, onlyFavorite, sortAlpha]);

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  const stats = {
    total: titles.length,
    watching: titles.filter((t) => t.status === 'watching').length,
    favorites: titles.filter((t) => t.isFavorite).length,
  };

  const saveForm = (data) => {
    if (editingId === null) {
      addTitle.mutate(data);
    } else {
      const favorite = titles.find((t) => t.id === editingId)?.isFavorite ?? false;
      updateTitle.mutate({ id: editingId, ...data, isFavorite: favorite });
    }
    setIsFormOpen(false);
    setEditingId(null);
  };

  const remove = (item) => {
    if (confirm('Точно удалить «' + item.title + '»?')) {
      removeTitle.mutate(item.id);
    }
  };

  if (isLoading) {
    return (
      <div>
        <h2>Личный кабинет</h2>
        <p className="muted">Загрузка...</p>
      </div>
    );
  }

  return (
    <div>
      <h2>Личный кабинет</h2>

      <StatsBar
        total={stats.total}
        watching={stats.watching}
        favorites={stats.favorites}
        onLogout={logout}
      />

      <FiltersPanel
        search={search}
        onSearchChange={setSearch}
        genre={genreFilter}
        onGenreChange={setGenreFilter}
        onlyFavorite={onlyFavorite}
        onOnlyFavoriteChange={setOnlyFavorite}
        sortAlpha={sortAlpha}
        onSortAlphaChange={setSortAlpha}
        onAdd={() => {
          setEditingId(null);
          setIsFormOpen(true);
        }}
      />

      {isFormOpen && (
        <TitleForm
          editing={editingId === null ? null : titles.find((t) => t.id === editingId) ?? null}
          onSave={saveForm}
          onCancel={() => setIsFormOpen(false)}
        />
      )}

      {filtered.length === 0 ? (
        <EmptyState text="Ничего не найдено. Измените фильтры или добавьте запись." />
      ) : (
        filtered.map((item) => (
          <TitleCard
            key={item.id}
            item={item}
            onToggleFavorite={() => toggleFavorite.mutate(item.id)}
            onEdit={() => {
              setEditingId(item.id);
              setIsFormOpen(true);
            }}
            onDelete={() => remove(item)}
            onEpisodeChange={(delta) => changeEpisode.mutate({ id: item.id, delta })}
            onRating={(rating) => setRating.mutate({ id: item.id, rating })}
          />
        ))
      )}
    </div>
  );
}
