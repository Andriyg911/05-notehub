import axios from 'axios';
import type { AxiosInstance, AxiosResponse } from 'axios';
import type { Note, NoteTag } from '../types/note';

// Створюємо екземпляр axios з базовим URL бекенду
const api: AxiosInstance = axios.create({
  baseURL: 'https://notehub-public.goit.study/api',
});

// Додаємо токен з .env у заголовки кожного запиту
api.interceptors.request.use((config) => {
  const token = import.meta.env.VITE_NOTEHUB_TOKEN as string | undefined;
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// ---- Типи для сервісних функцій ----
export interface FetchNotesParams {
  page?: number;
  perPage?: number;
  search?: string;
}

export interface FetchNotesResponse {
  totalPages: number;
  page: number;
  perPage: number;
  totalItems: number;
  notes: Note[];
}

export interface CreateNotePayload {
  title: string;
  content: string;
  tag: NoteTag;
}

export interface DeleteNoteResponse {
  deleted: Note;
}

// ---- Функції для роботи з бекендом ----

// Отримати список нотаток (з пагінацією та пошуком)
export async function fetchNotes(
  params: FetchNotesParams
): Promise<FetchNotesResponse> {
  const { page = 1, perPage = 12, search = '' } = params;
  const res: AxiosResponse<FetchNotesResponse> = await api.get('/notes', {
    params: { page, perPage, search },
  });
  return res.data;
}

// Створити нову нотатку
export async function createNote(
  payload: CreateNotePayload
): Promise<Note> {
  const res: AxiosResponse<Note> = await api.post('/notes', payload);
  return res.data;
}

// Видалити нотатку
export async function deleteNote(id: string): Promise<DeleteNoteResponse> {
  const res: AxiosResponse<DeleteNoteResponse> = await api.delete(`/notes/${id}`);
  return res.data;
}