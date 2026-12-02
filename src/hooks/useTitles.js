import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import * as api from '../api/api.js';

// читаем список тайтлов
export function useTitles() {
  return useQuery({
    queryKey: ['titles'],
    queryFn: api.fetchTitles,
  });
}

// общая обёртка: после любой мутации помечаем кэш устаревшим,
// и TanStack сам перезапрашивает список
function useTitleMutation(mutationFn) {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn,
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['titles'] }),
  });
}

export function useAddTitle() {
  return useTitleMutation(api.addTitle);
}

export function useUpdateTitle() {
  return useTitleMutation(api.updateTitle);
}

export function useRemoveTitle() {
  return useTitleMutation(api.removeTitle);
}

export function useToggleFavorite() {
  return useTitleMutation(api.toggleFavorite);
}

export function useChangeEpisode() {
  return useTitleMutation(({ id, delta }) => api.changeEpisode(id, delta));
}

export function useSetRating() {
  return useTitleMutation(({ id, rating }) => api.setRating(id, rating));
}
