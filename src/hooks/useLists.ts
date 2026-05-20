import { useState, useEffect, useCallback } from 'react';
import { getLists, createList, updateList, deleteList, type TodoList, type TodoItem } from '../services/api';
import { type PageMode } from '../types';

export function useLists(setPageMode: (mode: PageMode) => void) {
  const [lists, setLists] = useState<TodoList[]>([]);
  const [selectedListId, setSelectedListId] = useState<string | null>(null);
  const [listsLoading, setListsLoading] = useState(true);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);

  const loadLists = useCallback(async () => {
    setListsLoading(true);
    try {
      const data = await getLists();
      setLists(data);
      if (data.length > 0 && !selectedListId) setSelectedListId(data[0]._id);
    } catch (e) {
      console.error(e);
    } finally {
      setListsLoading(false);
    }
  }, [selectedListId]);

  useEffect(() => { loadLists(); }, []);

  const handleSelectList = (id: string) => {
    setSelectedListId(id);
    setPageMode('Overview');
  };

  const handleCreateList = async () => {
    const title = prompt('List name:');
    if (!title?.trim()) return;
    try {
      const newList = await createList(title.trim());
      setLists(prev => [...prev, newList]);
      setSelectedListId(newList._id);
      setPageMode('AddItem');
    } catch (e) {
      console.error(e);
    }
  };

  const handleUpdateList = async (id: string, title: string) => {
    if (!title?.trim()) return;
    try {
      const updatedList = await updateList(id, { title: title.trim() });
      setLists(prev => prev.map(l => l._id === id ? { ...l, title: updatedList.title } : l));
    } catch (e) {
      console.error(e);
    }
  };

  const handleDeleteList = async (id: string, e?: React.MouseEvent) => {
    if (e) e.stopPropagation();
    if (!confirm('Delete this list?')) return;
    try {
      await deleteList(id);
      const remaining = lists.filter(l => l._id !== id);
      setLists(remaining);
      if (selectedListId === id) {
        setSelectedListId(remaining[0]?._id || null);
        setPageMode('Overview');
      }
    } catch (e) {
      console.error(e);
    }
  };

  /** Optimistically append a stub item so the sidebar count updates immediately. */
  const appendItemStub = (listId: string) => {
    setLists(prev =>
      prev.map(l => l._id === listId ? { ...l, items: [...l.items, {} as TodoItem] } : l)
    );
  };

  const selectedList = lists.find(l => l._id === selectedListId) ?? null;

  return {
    lists,
    listsLoading,
    selectedList,
    selectedListId,
    sidebarCollapsed,
    setSidebarCollapsed,
    handleSelectList,
    handleCreateList,
    handleUpdateList,
    handleDeleteList,
    appendItemStub,
  };
}
