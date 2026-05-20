import { useDashboard } from '../../hooks/useDashboard';
import { DashboardBanner, Sidebar } from '../../components/layout';
import { ItemsTable, OverviewHeader, ItemForm } from '../../components/dashboard';
import PlusCircleSvg from '../../assets/icons/Plus circle.svg';
import MenuSvg from '../../assets/icons/Menu.svg';
import './Dashboard.css';

export default function DashboardPage() {
  const dash = useDashboard();

  return (
    <div className="dashboard-page">
      <DashboardBanner
        username={dash.username}
        backendOnline={dash.backendOnline}
        onLogout={dash.handleLogout}
      />

      <div className="dashboard-main" style={{ position: 'relative' }}>
        {dash.sidebarCollapsed && (
          <button
            className="sidebar-toggle-outer"
            onClick={() => dash.setSidebarCollapsed(false)}
            title="Expand sidebar"
          >
            <img src={MenuSvg} alt="menu" />
          </button>
        )}

        <Sidebar
          lists={dash.lists}
          selectedListId={dash.selectedListId}
          loading={dash.listsLoading}
          collapsed={dash.sidebarCollapsed}
          onCollapse={() => dash.setSidebarCollapsed(v => !v)}
          onSelectList={dash.handleSelectList}
          onNewList={dash.handleCreateList}
          onDeleteList={dash.handleDeleteList}
        />

        <main className="main-content">
          {!dash.selectedList ? (
            <div className="empty-state">
              <img src={PlusCircleSvg} alt="" width={48} style={{ opacity: 0.3 }} />
              <p>Select or create a list to get started</p>
            </div>
          ) : dash.pageMode === 'Overview' ? (
            <div className="page-view" key="overview">
              <OverviewHeader
                list={dash.selectedList}
                newItemText={dash.newItemText}
                onNewItemTextChange={dash.setNewItemText}
                onAddClick={() => dash.setPageMode('AddItem')}
                onUpdateList={dash.handleUpdateList}
                onDeleteList={dash.handleDeleteList}
              />
              <ItemsTable
                items={dash.items}
                columns={dash.columns}
                loading={dash.itemsLoading}
                startIndex={dash.startIndex}
                pagination={dash.pagination}
                pageNumbers={dash.pageNumbers}
                onToggleCheck={dash.handleToggleCheck}
                onOpenEdit={dash.handleOpenEdit}
                onDelete={dash.handleDeleteItem}
                onLimitChange={dash.handleLimitChange}
                onPageChange={dash.handlePageChange}
                onAddColumn={dash.handleAddColumn}
                onUpdateColumn={dash.handleUpdateColumn}
                onDeleteColumn={dash.handleDeleteColumn}
              />
            </div>
          ) : dash.pageMode === 'AddItem' ? (
            <ItemForm
              mode="add"
              list={dash.selectedList}
              text={dash.newItemText}
              onTextChange={dash.setNewItemText}
              checked={dash.newItemChecked}
              onCheckedChange={dash.setNewItemChecked}
              onConfirm={dash.handleAddItem}
              onCancel={dash.cancelAdd}
              columns={dash.columns}
              customFields={dash.newItemCustomFields}
              onCustomFieldsChange={dash.setNewItemCustomFields}
            />
          ) : (
            <ItemForm
              mode="edit"
              list={dash.selectedList}
              text={dash.editTitle}
              onTextChange={dash.setEditTitle}
              checked={dash.editChecked}
              onCheckedChange={dash.setEditChecked}
              onConfirm={dash.handleConfirmEdit}
              onCancel={dash.cancelEdit}
              originalItem={dash.editingItem}
              columns={dash.columns}
              customFields={dash.editCustomFields}
              onCustomFieldsChange={dash.setEditCustomFields}
            />
          )}
        </main>
      </div>

      
    </div>
  );
}
