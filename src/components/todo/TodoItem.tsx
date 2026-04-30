import { useState } from 'react';
import { Trash2, Pencil, Check, X } from 'lucide-react';
import clsx from 'clsx';
import { Todo } from '@/types';
import { formatDate } from '@/lib/utils';
import styles from './TodoItem.module.css';

type TodoItemProps = {
  todo: Todo;
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
  onEdit: (id: string, text: string) => void;
};

export default function TodoItem({ todo, onToggle, onDelete, onEdit }: TodoItemProps) {
  const [editing, setEditing] = useState(false);
  const [editText, setEditText] = useState(todo.text);

  function handleEditSave() {
    if (editText.trim()) {
      onEdit(todo.id, editText);
      setEditing(false);
    }
  }

  function handleEditCancel() {
    setEditText(todo.text);
    setEditing(false);
  }

  function handleKeyDown(e: React.KeyboardEvent<HTMLInputElement>) {
    if (e.key === 'Enter') handleEditSave();
    if (e.key === 'Escape') handleEditCancel();
  }

  const priorityClass = styles[todo.priority];

  return (
    <li className={clsx(styles.item, todo.completed && styles.completed)}>
      <div className={clsx(styles.priorityBar, priorityClass)} />
      <button
        className={clsx(styles.checkbox, todo.completed && styles.checked)}
        onClick={() => onToggle(todo.id)}
        aria-label="Toggle todo"
      >
        {todo.completed && <Check size={12} strokeWidth={3} />}
      </button>

      <div className={styles.content}>
        {editing ? (
          <input
            className={styles.editInput}
            value={editText}
            onChange={(e: React.ChangeEvent<HTMLInputElement>) => setEditText(e.target.value)}
            onKeyDown={handleKeyDown}
            autoFocus
          />
        ) : (
          <>
            <span className={styles.text}>{todo.text}</span>
            <span className={styles.date}>{formatDate(todo.createdAt)}</span>
          </>
        )}
      </div>

      <div className={styles.actions}>
        {editing ? (
          <>
            <button className={clsx(styles.actionBtn, styles.saveBtn)} onClick={handleEditSave} aria-label="Save">
              <Check size={15} />
            </button>
            <button className={clsx(styles.actionBtn, styles.cancelBtn)} onClick={handleEditCancel} aria-label="Cancel">
              <X size={15} />
            </button>
          </>
        ) : (
          <>
            <button
              className={clsx(styles.actionBtn, styles.editBtn)}
              onClick={() => setEditing(true)}
              aria-label="Edit"
              disabled={todo.completed}
            >
              <Pencil size={15} />
            </button>
            <button
              className={clsx(styles.actionBtn, styles.deleteBtn)}
              onClick={() => onDelete(todo.id)}
              aria-label="Delete"
            >
              <Trash2 size={15} />
            </button>
          </>
        )}
      </div>
    </li>
  );
}
