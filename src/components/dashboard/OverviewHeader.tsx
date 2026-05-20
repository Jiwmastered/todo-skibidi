import { useState, useEffect } from 'react';
import { type TodoList } from '../../services/api';
import { Button, Input } from '../ui';
import PlusSvg from '../../assets/icons/TableGroupMax-H-3/Plus.svg';
import TrashSvg from '../../assets/icons/TableGroupMax-H-3/Trash.svg';

interface OverviewHeaderProps {
  list: TodoList;
  newItemText: string;
  onNewItemTextChange: (text: string) => void;
  onAddClick: () => void;
  onUpdateList: (id: string, title: string) => void;
  onDeleteList: (id: string) => void;
}

export function OverviewHeader({ list, newItemText, onNewItemTextChange, onAddClick, onUpdateList, onDeleteList }: OverviewHeaderProps) {
  const [editTitle, setEditTitle] = useState(list.title);

  useEffect(() => {
    setEditTitle(list.title);
  }, [list.title]);

  const handleBlur = () => {
    if (editTitle !== list.title) {
      onUpdateList(list._id, editTitle);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      e.currentTarget.blur();
    }
  };

  return (
    <>
      <div className="content-header" style={{ display: 'flex', flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start' }}>
        <div style={{ display: 'flex', flexDirection: 'column', flex: 1 }}>
          <span className="content-label">LIST</span>
          <input
            className="content-title"
            style={{ 
              background: 'transparent', 
              border: 'none', 
              outline: 'none', 
              padding: 0, 
              margin: 0,
              width: '100%',
              fontFamily: 'inherit'
            }}
            value={editTitle}
            onChange={(e) => setEditTitle(e.target.value)}
            onBlur={handleBlur}
            onKeyDown={handleKeyDown}
          />
        </div>
        <Button
          variant="blue"
          className="ant-btn-figma-add"
          onClick={() => onDeleteList(list._id)}
          icon={<img src={TrashSvg} alt="" width={10} />}
          style={{ marginTop: '24px' }}
        >
          DELETE
        </Button>
      </div>

      {/* Add item quick bar */}
      <div className="add-item-section">
        <p className="add-item-label">ADD YOUR LIST</p>
        <div className="add-item-field field">
          <Input
            className="add-item-input-inner"
            placeholder="Type an item..."
            value={newItemText}
            onChange={e => onNewItemTextChange(e.target.value)}
            onPressEnter={() => {
              if (newItemText.trim()) {
                onAddClick();
              }
            }}
          />
          <span className="add-item-content-badge">Content</span>
          <Button
            id="btn-add-item-overview"
            variant="blue"
            className="ant-btn-figma-add"
            onClick={onAddClick}
            icon={<img src={PlusSvg} alt="" width={10} />}
          >
            ADD
          </Button>
        </div>
      </div>
    </>
  );
}
