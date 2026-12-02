import { START_LIST } from '../data/titles.js';

const STORAGE_KEY = 'kinoteka-api';
const LATENCY = 300; // имитация сетевой задержки

const delay = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

function readAll() {
  const raw = localStorage.getItem(STORAGE_KEY);
  if (raw === null) return START_LIST;
  try {
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : START_LIST;
  } catch {
    return START_LIST;
  }
}

function writeAll(titles) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(titles));
}

export async function fetchTitles() {
  await delay(LATENCY);
  return readAll();
}

export async function addTitle(data) {
  await delay(LATENCY);
  const titles = readAll();
  const maxId = titles.reduce((max, t) => Math.max(max, t.id), 0);
  const item = { id: maxId + 1, ...data };
  writeAll([...titles, item]);
  return item;
}

export async function updateTitle(item) {
  await delay(LATENCY);
  writeAll(readAll().map((t) => (t.id === item.id ? item : t)));
  return item;
}

export async function removeTitle(id) {
  await delay(LATENCY);
  writeAll(readAll().filter((t) => t.id !== id));
  return id;
}

export async function toggleFavorite(id) {
  await delay(LATENCY);
  writeAll(readAll().map((t) => (t.id === id ? { ...t, isFavorite: !t.isFavorite } : t)));
  return id;
}

export async function changeEpisode(id, delta) {
  await delay(LATENCY);
  writeAll(readAll().map((t) => (t.id === id ? { ...t, episode: Math.max(1, t.episode + delta) } : t)));
  return id;
}

export async function setRating(id, rating) {
  await delay(LATENCY);
  writeAll(readAll().map((t) => (t.id === id ? { ...t, rating } : t)));
  return id;
}
