import { type TodoList } from '../../services/api';
import { Spinner } from '../ui';
import MenuSvg from '../../assets/icons/Menu.svg';
import PlusCircleSvg from '../../assets/icons/Plus circle.svg';
import CheckCircleSvg from '../../assets/icons/Check circle.svg';

interface SidebarProps {
  lists: TodoList[];
  selectedListId: string | null;
  loading: boolean;
  collapsed: boolean;
  onCollapse: () => void;
  onSelectList: (id: string) => void;
  onNewList: () => void;
  onDeleteList: (id: string, e: React.MouseEvent) => void;
}

export function Sidebar({
  lists,
  selectedListId,
  loading,
  collapsed,
  onCollapse,
  onSelectList,
  onNewList,
  onDeleteList,
}: SidebarProps) {
  return (
    <aside className={`sidebar ${collapsed ? 'collapsed' : ''}`}>
      <div className="sidebar-header">
        <span className="sidebar-header-label">MY LISTS</span>
        <button
          id="btn-sidebar-collapse"
          className="sidebar-collapse-btn"
          onClick={onCollapse}
          title="Collapse sidebar"
        >
          <img src={MenuSvg} alt="menu" />
        </button>
      </div>

      <button
        id="btn-new-list"
        className="sidebar-new-list-btn"
        onClick={onNewList}
      >
        New List
        <img src={PlusCircleSvg} alt="add" />
      </button>

      <div className="sidebar-list-scroll">
        {loading ? (
          <Spinner />
        ) : (
          <div className="sidebar-lists-group">
            {lists.map(list => (
              <button
                key={list._id}
                className={`sidebar-list-btn ${list._id === selectedListId ? 'selected' : ''}`}
                onClick={() => onSelectList(list._id)}
                onContextMenu={e => onDeleteList(list._id, e)}
                title="Right-click to delete"
              >
                <span className="sidebar-list-btn-name">{list.title}</span>
                <span className="sidebar-list-badge">
                  <span className="sidebar-list-badge-count">{list.items.length}</span>
                  <img src={CheckCircleSvg} alt="" />
                </span>
              </button>
            ))}
            {lists.length === 0 && (
              <p style={{ color: 'var(--text-dim)', fontSize: 13, textAlign: 'center', padding: '20px 0' }}>
                No lists yet
              </p>
            )}
          </div>
        )}
      </div>
    </aside>
  );
}
