import { type TodoItem, type ColumnMap, type ColumnType } from '../../services/api';
import { CheckBox, Spinner, Button } from '../ui';
import EditSvg from '../../assets/icons/TableGroupMax-H-3/Edit.svg';
import TrashSvg from '../../assets/icons/TableGroupMax-H-3/Trash.svg';
import PlusSvg from '../../assets/icons/TableGroupMax-H-3/Plus.svg';
import ChevronDownSvg from '../../assets/icons/TableGroupMax-H-3/Chevron down.svg';

interface ItemsTableProps {
  items: TodoItem[];
  columns: ColumnMap;
  loading: boolean;
  startIndex: number;
  pagination: {
    totalItems: number;
    currentPage: number;
    limit: number;
    totalPages: number;
  };
  pageNumbers: (number | '...')[];
  onToggleCheck: (item: TodoItem) => void;
  onOpenEdit: (item: TodoItem) => void;
  onDelete: (item: TodoItem) => void;
  onLimitChange: (limit: number) => void;
  onPageChange: (page: number) => void;
  onAddColumn?: (name: string, type: ColumnType, label?: string) => Promise<void>;
  onUpdateColumn?: (columnName: string, data: { name?: string; type?: ColumnType; label?: string }) => Promise<void>;
  onDeleteColumn?: (columnName: string) => Promise<void>;
}

export function ItemsTable({
  items,
  columns,
  loading,
  startIndex,
  pagination,
  pageNumbers,
  onToggleCheck,
  onOpenEdit,
  onDelete,
  onLimitChange,
  onPageChange,
  onAddColumn,
  onUpdateColumn,
  onDeleteColumn,
}: ItemsTableProps) {
  const colSpanCount = 4 + Object.keys(columns).length;

  const triggerAddColumn = async () => {
    const name = prompt("Enter column name (e.g., Price, Category):");
    if (!name) return;
    const typeStr = prompt("Enter column type (text, number, date, boolean):", "text");
    if (!typeStr) return;
    const type = typeStr.toLowerCase().trim() as ColumnType;
    if (!['text', 'number', 'date', 'boolean'].includes(type)) {
      alert("Invalid type! Must be one of: text, number, date, boolean");
      return;
    }
    const label = prompt(`Enter friendly label for column (optional, defaults to "${name}"):`) || undefined;
    try {
      if (onAddColumn) {
        await onAddColumn(name.trim(), type, label?.trim());
      }
    } catch (e: any) {
      alert(e.message || "Failed to add column");
    }
  };

  return (
    <div className="table-group">
      <div className="table-wrap">
        {loading ? (
          <Spinner />
        ) : (
          <>
            <table className="todo-table">
              <thead>
                <tr>
                  <th className="th-id" style={{ minWidth: 44 }}>ID</th>
                  <th className="th-std th-checked" style={{ minWidth: 78 }}>Checked</th>
                  <th className="th-std th-content">Content</th>
                  {Object.entries(columns).map(([colName, colDef]) => (
                    <th
                      key={colName}
                      className="th-std"
                      style={{ cursor: 'pointer', userSelect: 'none', position: 'relative' }}
                      title="Double-click to rename/delete column"
                      onDoubleClick={() => {
                        const newName = prompt(`Rename column "${colName}" to: (leave empty to delete column)`);
                        if (newName === null) return;
                        if (newName.trim() === '') {
                          if (confirm(`Are you sure you want to delete column "${colName}"?`)) {
                            onDeleteColumn?.(colName);
                          }
                        } else {
                          onUpdateColumn?.(colName, { name: newName.trim(), label: newName.trim() });
                        }
                      }}
                    >
                      {colDef.label || colName}
                      <span style={{ fontSize: 9, opacity: 0.5, display: 'block', fontWeight: 'normal', marginTop: 2 }}>
                        ({colDef.type}) ✎
                      </span>
                    </th>
                  ))}
                  <th className="th-std th-action" style={{ borderRight: 'none', minWidth: 163 }}></th>
                </tr>
              </thead>
              <tbody>
                {items.length === 0 ? (
                  <tr>
                    <td colSpan={colSpanCount} style={{ textAlign: 'center', padding: '32px', color: 'var(--text-dim)', fontSize: 13, background: 'var(--bg-cell)', borderBottomLeftRadius: 15, borderBottomRightRadius: 15 }}>
                      No items yet — click ADD above
                    </td>
                  </tr>
                ) : (
                  items.map((item, idx) => (
                    <tr key={item._id}>
                      <td className="td-index">{startIndex + idx + 1}</td>
                      <td className="td-checked">
                        <div style={{ display: 'flex', justifyContent: 'center' }}>
                          <CheckBox
                            checked={item.completed}
                            onClick={() => onToggleCheck(item)}
                            title={item.completed ? 'Mark incomplete' : 'Mark complete'}
                          />
                        </div>
                      </td>
                      <td className="td-content">{item.title}</td>
                      
                      {Object.entries(columns).map(([colName, colDef]) => {
                        const val = item.customFields?.[colName];
                        let display = '';
                        if (val !== undefined && val !== null) {
                          if (colDef.type === 'boolean') {
                            display = val ? '✅ Yes' : '❌ No';
                          } else if (colDef.type === 'date') {
                            display = new Date(val as string).toLocaleDateString();
                          } else {
                            display = String(val);
                          }
                        }
                        return (
                          <td
                            key={colName}
                            className="td-content"
                            style={{ fontStyle: val === undefined || val === null ? 'italic' : 'normal', color: val === undefined || val === null ? 'var(--text-dim)' : 'var(--text-primary)' }}
                          >
                            {display || '-'}
                          </td>
                        );
                      })}

                      <td className="td-action">
                        <div className="td-action-inner">
                          <Button
                            className="ant-btn-figma-edit"
                            variant="gold"
                            onClick={() => onOpenEdit(item)}
                            icon={<img src={EditSvg} alt="" width={10} />}
                          >
                            EDIT
                          </Button>
                          <Button
                            className="ant-btn-figma-delete"
                            variant="red"
                            onClick={() => onDelete(item)}
                            icon={<img src={TrashSvg} alt="" width={10} />}
                          >
                            DELETE
                          </Button>
                        </div>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>

            {pagination.totalItems > 0 && (
              <div className="pagination-row">
                <div className="pagination-total">Total {pagination.totalItems} Records</div>
                <div className="pagination-limit">
                  <span>Showing</span>
                  <select
                    value={pagination.limit}
                    onChange={e => onLimitChange(Number(e.target.value))}
                  >
                    {[5, 10, 20, 50].map(n => <option key={n} value={n}>{n}</option>)}
                  </select>
                  <img src={ChevronDownSvg} alt="" width={10} style={{ opacity: 0.5 }} />
                  <span>Records/Page</span>
                </div>
                <div className="pagination-pages">
                  {pageNumbers.map((p, i) =>
                    p === '...' ? (
                      <span key={`e${i}`} className="page-ellipsis">...</span>
                    ) : (
                      <button
                        key={p}
                        className={`page-badge ${p === pagination.currentPage ? 'active' : ''}`}
                        onClick={() => onPageChange(p as number)}
                      >
                        {p}
                      </button>
                    )
                  )}
                </div>
              </div>
            )}
          </>
        )}
      </div>

      {/* ADD+ column button */}
      <button
        id="btn-add-column"
        className="add-column-btn"
        title="Add column"
        onClick={triggerAddColumn}
      >
        ADD
        <img src={PlusSvg} alt="+" />
      </button>
    </div>
  );
}
