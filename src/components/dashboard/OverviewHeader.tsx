import { type TodoList } from '../../services/api';
import { Button, Input } from '../ui';
import PlusSvg from '../../assets/icons/TableGroupMax-H-3/Plus.svg';

interface OverviewHeaderProps {
  list: TodoList;
  newItemText: string;
  onNewItemTextChange: (text: string) => void;
  onAddClick: () => void;
}

export function OverviewHeader({ list, newItemText, onNewItemTextChange, onAddClick }: OverviewHeaderProps) {
  return (
    <>
      <div className="content-header">
        <span className="content-label">LIST</span>
        <h1 className="content-title">{list.title}</h1>
      </div>

      {/* Add item quick bar */}
      <div className="add-item-section">
        <p className="add-item-label">ADD YOUR LIST</p>
        <div className="add-item-field">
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
