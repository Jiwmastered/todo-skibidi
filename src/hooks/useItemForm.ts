import { useState } from 'react';
import { addItem, updateItem, type TodoItem } from '../services/api';
import { type PageMode } from '../types';

interface UseItemFormOptions {
  selectedListId: string | null;
  currentPage: number;
  limit: number;
  onItemSaved: (listId: string, page: number, limit: number) => void;
  onItemAdded: (listId: string) => void;
  setPageMode: (mode: PageMode) => void;
}

export function useItemForm({
  selectedListId,
  currentPage,
  limit,
  onItemSaved,
  onItemAdded,
  setPageMode,
}: UseItemFormOptions) {
  /* ── Add form ── */
  const [newItemText, setNewItemText] = useState('');
  const [newItemChecked, setNewItemChecked] = useState(false);
  const [newItemCustomFields, setNewItemCustomFields] = useState<Record<string, any>>({});

  /* ── Edit form ── */
  const [editingItem, setEditingItem] = useState<TodoItem | null>(null);
  const [editTitle, setEditTitle] = useState('');
  const [editChecked, setEditChecked] = useState(false);
  const [editCustomFields, setEditCustomFields] = useState<Record<string, any>>({});

  const handleAddItem = async () => {
    if (!newItemText.trim() || !selectedListId) return;
    try {
      await addItem(selectedListId, newItemText.trim(), newItemCustomFields);
      setNewItemText('');
      setNewItemChecked(false);
      setNewItemCustomFields({});
      onItemSaved(selectedListId, currentPage, limit);
      onItemAdded(selectedListId);
      setPageMode('Overview');
    } catch (e) {
      console.error(e);
    }
  };

  const handleOpenEdit = (item: TodoItem) => {
    setEditingItem(item);
    setEditTitle(item.title);
    setEditChecked(item.completed);
    setEditCustomFields(item.customFields || {});
    setPageMode('EditItem');
  };

  const handleConfirmEdit = async () => {
    if (!editingItem || !selectedListId) return;
    try {
      await updateItem(selectedListId, editingItem._id, {
        title: editTitle.trim() || editingItem.title,
        completed: editChecked,
        customFields: editCustomFields,
      });
      onItemSaved(selectedListId, currentPage, limit);
      setEditingItem(null);
      setEditCustomFields({});
      setPageMode('Overview');
    } catch (e) {
      console.error(e);
    }
  };

  const cancelAdd = () => {
    setNewItemText('');
    setNewItemChecked(false);
    setNewItemCustomFields({});
    setPageMode('Overview');
  };

  const cancelEdit = () => {
    setEditTitle('');
    setEditCustomFields({});
    setEditingItem(null);
    setPageMode('Overview');
  };

  return {
    newItemText,
    setNewItemText,
    newItemChecked,
    setNewItemChecked,
    newItemCustomFields,
    setNewItemCustomFields,
    handleAddItem,
    cancelAdd,
    editingItem,
    editTitle,
    setEditTitle,
    editChecked,
    setEditChecked,
    editCustomFields,
    setEditCustomFields,
    handleOpenEdit,
    handleConfirmEdit,
    cancelEdit,
  };
}
