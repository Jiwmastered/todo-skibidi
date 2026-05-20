import { type TodoList, type TodoItem, type ColumnMap } from '../../services/api';
import { CheckBox, Button } from '../ui';

interface ItemFormProps {
  mode: 'add' | 'edit';
  list: TodoList;
  text: string;
  onTextChange: (text: string) => void;
  checked: boolean;
  onCheckedChange: (checked: boolean) => void;
  onConfirm: () => void;
  onCancel: () => void;
  originalItem?: TodoItem | null;
  columns: ColumnMap;
  customFields: Record<string, any>;
  onCustomFieldsChange: (fields: Record<string, any>) => void;
}

export function ItemForm({
  mode,
  list,
  text,
  onTextChange,
  checked,
  onCheckedChange,
  onConfirm,
  onCancel,
  originalItem,
  columns,
  customFields,
  onCustomFieldsChange,
}: ItemFormProps) {
  const isAdd = mode === 'add';

  return (
    <div className="page-view" key={mode}>
      <div className="content-header">
        <span className="content-label">{list.title}</span>
        <h1 className="content-title-sm">{isAdd ? 'ADD ITEM' : 'EDIT ITEM'}</h1>
      </div>

      <div className="form-page-wrap">
        <p className="add-item-label">ITEM DETAILS</p>

        {/* Content textarea */}
        <div className="form-field-full">
          <textarea
            placeholder={
              isAdd
                ? `Enter a detailed description of the item you wish to track.\nSpecify the item name, purchase date, cost, and any other relevant details.`
                : ''
            }
            value={text}
            onChange={e => onTextChange(e.target.value)}
            autoFocus
          />
          <span className="form-field-badge">Content</span>
        </div>

        {/* Checked + Created Date row */}
        <div className="form-wrapped-row">
          <div className="form-field-inline" style={{ flex: 1 }}>
            <CheckBox
              checked={checked}
              onClick={() => onCheckedChange(!checked)}
            />
            <span className="form-field-badge">Checked</span>
          </div>
          <div className="form-field-inline" style={{ flex: 1 }}>
            <span style={{ fontSize: 14, fontWeight: 700, color: 'var(--text-primary)' }}>
              {originalItem?.createdAt
                ? new Date(originalItem.createdAt).toLocaleDateString()
                : '--/--/--'}
            </span>
            <span className="form-field-badge">Created Date</span>
          </div>
        </div>

        {/* Dynamic Custom Fields Section */}
        {Object.keys(columns).length > 0 && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '13px', width: '100%', marginTop: '10px' }}>
            <p className="add-item-label">CUSTOM FIELDS</p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '13px', width: '100%' }}>
              {Object.entries(columns).map(([colName, colDef]) => {
                const value = customFields[colName];
                const displayValue = value !== undefined && value !== null ? value : '';

                if (colDef.type === 'boolean') {
                  return (
                    <div className="form-field-inline" key={colName} style={{ width: '100%' }}>
                      <CheckBox
                        checked={!!value}
                        onClick={() => onCustomFieldsChange({ ...customFields, [colName]: !value })}
                      />
                      <span className="form-field-badge">{colDef.label || colName}</span>
                    </div>
                  );
                }

                return (
                  <div className="form-field-inline" key={colName} style={{ width: '100%' }}>
                    <input
                      className="add-item-input-inner"
                      type={colDef.type === 'number' ? 'number' : colDef.type === 'date' ? 'date' : 'text'}
                      value={colDef.type === 'date' && displayValue ? new Date(displayValue).toISOString().substring(0, 10) : displayValue}
                      placeholder={`Enter ${colDef.label || colName}...`}
                      style={{ flex: 1, background: 'none', border: 'none', outline: 'none', color: 'var(--text-primary)', fontWeight: 700, fontSize: 14 }}
                      onChange={e => {
                        let val: any = e.target.value;
                        if (colDef.type === 'number') {
                          val = e.target.value === '' ? null : Number(e.target.value);
                        }
                        onCustomFieldsChange({ ...customFields, [colName]: val });
                      }}
                    />
                    <span className="form-field-badge">{colDef.label || colName}</span>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* Buttons */}
        <div className="form-footer-btns" style={{ marginTop: '15px' }}>
          <Button
            id={isAdd ? 'btn-add-confirm' : 'btn-edit-confirm'}
            variant="pill-confirm"
            style={{
              background: isAdd ? 'var(--accent-blue)' : 'var(--accent-gold)',
              borderColor: isAdd ? 'var(--accent-blue-border)' : 'var(--accent-gold-border)',
              color: 'white',
            }}
            onClick={onConfirm}
            disabled={isAdd && !text.trim()}
          >
            {isAdd ? 'ADD' : 'CONFIRM EDIT ✎'}
          </Button>
          <Button
            id={isAdd ? 'btn-add-cancel' : 'btn-edit-cancel'}
            variant="pill-cancel"
            onClick={onCancel}
          >
            CANCEL
          </Button>
        </div>
      </div>
    </div>
  );
}
