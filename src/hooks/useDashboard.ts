import { useState, useEffect } from 'react';
import { checkBackend } from '../services/api';
import { type PageMode } from '../types';
import { useAuth } from './useAuth';
import { useLists } from './useLists';
import { useItems } from './useItems';
import { useItemForm } from './useItemForm';

export type { PageMode };

export function useDashboard() {
  const [pageMode, setPageMode] = useState<PageMode>('Overview');
  const [backendOnline, setBackendOnline] = useState(false);

  const auth = useAuth();
  const lists = useLists(setPageMode);
  const items = useItems(lists.selectedListId);
  const form = useItemForm({
    selectedListId: lists.selectedListId,
    currentPage: items.pagination.currentPage,
    limit: items.pagination.limit,
    onItemSaved: items.loadItems,
    onItemAdded: lists.appendItemStub,
    setPageMode,
  });

  useEffect(() => { checkBackend().then(setBackendOnline); }, []);

  return {
    // auth
    username: auth.username,
    handleLogout: auth.handleLogout,

    // backend status
    backendOnline,

    // layout
    pageMode,
    setPageMode,
    sidebarCollapsed: lists.sidebarCollapsed,
    setSidebarCollapsed: lists.setSidebarCollapsed,

    // lists
    lists: lists.lists,
    listsLoading: lists.listsLoading,
    selectedList: lists.selectedList,
    selectedListId: lists.selectedListId,
    handleSelectList: lists.handleSelectList,
    handleCreateList: lists.handleCreateList,
    handleUpdateList: lists.handleUpdateList,
    handleDeleteList: lists.handleDeleteList,

    // items
    items: items.items,
    columns: items.columns,
    itemsLoading: items.itemsLoading,
    pagination: items.pagination,
    pageNumbers: items.pageNumbers,
    startIndex: items.startIndex,
    handleToggleCheck: items.handleToggleCheck,
    handleDeleteItem: items.handleDeleteItem,
    handlePageChange: items.handlePageChange,
    handleLimitChange: items.handleLimitChange,
    handleAddColumn: items.handleAddColumn,
    handleUpdateColumn: items.handleUpdateColumn,
    handleDeleteColumn: items.handleDeleteColumn,

    // add form
    newItemText: form.newItemText,
    setNewItemText: form.setNewItemText,
    newItemChecked: form.newItemChecked,
    setNewItemChecked: form.setNewItemChecked,
    newItemCustomFields: form.newItemCustomFields,
    setNewItemCustomFields: form.setNewItemCustomFields,
    handleAddItem: form.handleAddItem,
    cancelAdd: form.cancelAdd,

    // edit form
    editingItem: form.editingItem,
    editTitle: form.editTitle,
    setEditTitle: form.setEditTitle,
    editChecked: form.editChecked,
    setEditChecked: form.setEditChecked,
    editCustomFields: form.editCustomFields,
    setEditCustomFields: form.setEditCustomFields,
    handleOpenEdit: form.handleOpenEdit,
    handleConfirmEdit: form.handleConfirmEdit,
    cancelEdit: form.cancelEdit,
  };
}
