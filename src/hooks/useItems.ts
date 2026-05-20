import { useState, useEffect, useCallback } from 'react';
import {
  getItems,
  updateItem,
  deleteItem,
  addColumn,
  updateColumn,
  deleteColumn,
  type TodoItem,
  type ColumnMap,
  type ColumnType,
} from '../services/api';
import { type Pagination } from '../types';

const DEFAULT_PAGINATION: Pagination = {
  totalItems: 0,
  totalPages: 1,
  currentPage: 1,
  limit: 10,
};

export function buildPages(current: number, total: number): (number | '...')[] {
  if (total <= 7) return Array.from({ length: total }, (_, i) => i + 1);
  const pages: (number | '...')[] = [1];
  if (current > 3) pages.push('...');
  for (let i = Math.max(2, current - 1); i <= Math.min(total - 1, current + 1); i++) {
    pages.push(i);
  }
  if (current < total - 2) pages.push('...');
  pages.push(total);
  return pages;
}

export function useItems(selectedListId: string | null) {
  const [items, setItems] = useState<TodoItem[]>([]);
  const [columns, setColumns] = useState<ColumnMap>({});
  const [pagination, setPagination] = useState<Pagination>(DEFAULT_PAGINATION);
  const [itemsLoading, setItemsLoading] = useState(false);

  const loadItems = useCallback(async (listId: string, page = 1, limit = 10) => {
    setItemsLoading(true);
    try {
      const res = await getItems(listId, page, limit);
      setItems(res.items);
      setPagination(res.pagination);
      setColumns(res.columns || {});
    } catch (e) {
      console.error(e);
    } finally {
      setItemsLoading(false);
    }
  }, []);

  useEffect(() => {
    if (selectedListId) {
      loadItems(selectedListId, 1, pagination.limit);
    } else {
      setItems([]);
      setColumns({});
      setPagination(DEFAULT_PAGINATION);
    }
  }, [selectedListId]);

  const handleToggleCheck = async (item: TodoItem) => {
    if (!selectedListId) return;
    try {
      await updateItem(selectedListId, item._id, { completed: !item.completed });
      setItems(prev =>
          prev.map(i => i._id === item._id ? { ...i, completed: !i.completed } : i)
      );
    } catch (e) {
      console.error(e);
    }
  };

  const handleDeleteItem = async (item: TodoItem) => {
    if (!selectedListId || !confirm(`Delete "${item.title}"?`)) return;
    try {
      await deleteItem(selectedListId, item._id);
      loadItems(selectedListId, pagination.currentPage, pagination.limit);
    } catch (e) {
      console.error(e);
    }
  };

  const handlePageChange = (page: number) => {
    if (selectedListId) loadItems(selectedListId, page, pagination.limit);
  };

  const handleLimitChange = (limit: number) => {
    if (selectedListId) loadItems(selectedListId, 1, limit);
  };

  const handleAddColumn = async (name: string, type: ColumnType, label?: string) => {
    if (!selectedListId) return;
    try {
      const updatedCols = await addColumn(selectedListId, name, type, label);
      setColumns(updatedCols);
      await loadItems(selectedListId, pagination.currentPage, pagination.limit);
    } catch (e) {
      console.error(e);
      throw e;
    }
  };

  const handleUpdateColumn = async (columnName: string, data: { name?: string; type?: ColumnType; label?: string }) => {
    if (!selectedListId) return;
    try {
      const updatedCols = await updateColumn(selectedListId, columnName, data);
      setColumns(updatedCols);
      await loadItems(selectedListId, pagination.currentPage, pagination.limit);
    } catch (e) {
      console.error(e);
      throw e;
    }
  };

  const handleDeleteColumn = async (columnName: string) => {
    if (!selectedListId || !confirm(`Delete column "${columnName}"? This will permanently delete all values for this column across all items!`)) return;
    try {
      const updatedCols = await deleteColumn(selectedListId, columnName);
      setColumns(updatedCols);
      await loadItems(selectedListId, pagination.currentPage, pagination.limit);
    } catch (e) {
      console.error(e);
      throw e;
    }
  };

  const pageNumbers = buildPages(pagination.currentPage, pagination.totalPages);
  const startIndex = (pagination.currentPage - 1) * pagination.limit;

  return {
    items,
    columns,
    itemsLoading,
    pagination,
    pageNumbers,
    startIndex,
    loadItems,
    handleToggleCheck,
    handleDeleteItem,
    handlePageChange,
    handleLimitChange,
    handleAddColumn,
    handleUpdateColumn,
    handleDeleteColumn,
  };
}
