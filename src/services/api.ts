const API_BASE = import.meta.env.VITE_API_URL || 'http://localhost:3000';

// ── Token helpers ──────────────────────────────────────────────
export const getToken = (): string | null => localStorage.getItem('token');
export const getUsername = (): string | null => localStorage.getItem('username');
export const setAuth = (token: string, username: string) => {
  localStorage.setItem('token', token);
  localStorage.setItem('username', username);
};
export const clearAuth = () => {
  localStorage.removeItem('token');
  localStorage.removeItem('username');
};
export const isAuthenticated = (): boolean => !!getToken();

// ── Base fetch helper ──────────────────────────────────────────
async function request<T>(
  path: string,
  options: RequestInit = {}
): Promise<T> {
  const token = getToken();
  const headers: HeadersInit = {
    'Content-Type': 'application/json',
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
    ...((options.headers as Record<string, string>) || {}),
  };
  const res = await fetch(`${API_BASE}${path}`, { ...options, headers });
  const data = await res.json();
  if (!res.ok) throw new Error(data.message || `HTTP ${res.status}`);
  return data as T;
}

// ── Auth ───────────────────────────────────────────────────────
export interface AuthResponse {
  _id: string;
  username: string;
  email: string;
  token: string;
}

export const login = (email: string, password: string) =>
  request<AuthResponse>('/api/auth/login', {
    method: 'POST',
    body: JSON.stringify({ email, password }),
  });

export const register = (username: string, email: string, password: string) =>
  request<AuthResponse>('/api/auth/register', {
    method: 'POST',
    body: JSON.stringify({ username, email, password }),
  });

// ── Todo Lists ─────────────────────────────────────────────────
export interface TodoList {
  _id: string;
  title: string;
  description?: string;
  items: TodoItem[];
  customFields?: Record<string, string>;
  createdAt: string;
  updatedAt: string;
}

export const getLists = () => request<TodoList[]>('/api/todos');

export const createList = (title: string) =>
  request<TodoList>('/api/todos', {
    method: 'POST',
    body: JSON.stringify({ title }),
  });

export const updateList = (id: string, data: Partial<TodoList>) =>
  request<TodoList>(`/api/todos/${id}`, {
    method: 'PUT',
    body: JSON.stringify(data),
  });

export const deleteList = (id: string) =>
  request<{ message: string }>(`/api/todos/${id}`, { method: 'DELETE' });

// ── Todo Items ─────────────────────────────────────────────────
export interface TodoItem {
  _id: string;
  title: string;
  completed: boolean;
  customFields?: Record<string, unknown>;
  createdAt?: string;
  updatedAt?: string;
}

export interface ItemsResponse {
  columns: Record<string, ColumnDef>;  // column definitions bundled with items
  items: TodoItem[];
  pagination: {
    totalItems: number;
    totalPages: number;
    currentPage: number;
    limit: number;
  };
}

export const getItems = (listId: string, page = 1, limit = 10) =>
  request<ItemsResponse>(`/api/todos/${listId}/items?page=${page}&limit=${limit}`);

export const addItem = (listId: string, title: string, customFields?: Record<string, unknown>) =>
  request<TodoItem>(`/api/todos/${listId}/items`, {
    method: 'POST',
    body: JSON.stringify({ title, completed: false, customFields }),
  });

export const updateItem = (listId: string, itemId: string, data: Partial<TodoItem>) =>
  request<TodoItem>(`/api/todos/${listId}/items/${itemId}`, {
    method: 'PUT',
    body: JSON.stringify(data),
  });

export const deleteItem = (listId: string, itemId: string) =>
  request<{ message: string }>(`/api/todos/${listId}/items/${itemId}`, {
    method: 'DELETE',
  });

// ── Custom Columns ─────────────────────────────────────────────
export type ColumnType = 'text' | 'number' | 'date' | 'boolean';

export interface ColumnDef {
  type: ColumnType;
  label: string;
}

export type ColumnMap = Record<string, ColumnDef>;

export const getColumns = (listId: string) =>
  request<ColumnMap>(`/api/todos/${listId}/columns`);

export const addColumn = (listId: string, name: string, type: ColumnType, label?: string) =>
  request<ColumnMap>(`/api/todos/${listId}/columns`, {
    method: 'POST',
    body: JSON.stringify({ name, type, label }),
  });

export const updateColumn = (listId: string, columnName: string, data: { name?: string; type?: ColumnType; label?: string }) =>
  request<ColumnMap>(`/api/todos/${listId}/columns/${encodeURIComponent(columnName)}`, {
    method: 'PUT',
    body: JSON.stringify(data),
  });

export const deleteColumn = (listId: string, columnName: string) =>
  request<ColumnMap>(`/api/todos/${listId}/columns/${encodeURIComponent(columnName)}`, {
    method: 'DELETE',
  });

// ── Health check ───────────────────────────────────────────────
export const checkBackend = async (): Promise<boolean> => {
  try {
    const res = await fetch(`${API_BASE}/`);
    return res.ok;
  } catch {
    return false;
  }
};
