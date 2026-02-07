import { useState, useRef, useEffect } from 'react';
import { useSortable } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import { useKanban } from '../context/KanbanContext';
import { getColumnConfig } from '../types/kanban';
import type { Card } from '../types/kanban';
import styles from './KanbanCard.module.css';

type Props = { card: Card };

export function KanbanCard({ card }: Props) {
  const { updateCardTitle, removeCard } = useKanban();
  const [editing, setEditing] = useState(false);
  const [value, setValue] = useState(card.title);
  const inputRef = useRef<HTMLInputElement>(null);
  const columnConfig = getColumnConfig(card.columnId);

  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id: card.id });

  useEffect(() => {
    setValue(card.title);
  }, [card.title]);

  useEffect(() => {
    if (editing && inputRef.current) {
      inputRef.current.focus();
      inputRef.current.select();
    }
  }, [editing]);

  const save = () => {
    const t = value.trim();
    if (t && t !== card.title) updateCardTitle(card.id, t);
    else setValue(card.title);
    setEditing(false);
  };

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') save();
    if (e.key === 'Escape') {
      setValue(card.title);
      setEditing(false);
    }
  };

  const showAccent = columnConfig.accentColor !== 'transparent';

  return (
    <div
      ref={setNodeRef}
      style={{
        transform: CSS.Transform.toString(transform),
        transition,
      }}
      className={`${styles.card} ${isDragging ? styles.dragging : ''}`}
      data-accent={showAccent ? 'true' : undefined}
    >
      {showAccent && (
        <div
          className={styles.accentBar}
          style={{ backgroundColor: columnConfig.accentColor }}
        />
      )}
      <div className={styles.content}>
        {editing ? (
          <input
            ref={inputRef}
            className={styles.input}
            value={value}
            onChange={(e) => setValue(e.target.value)}
            onBlur={save}
            onKeyDown={onKeyDown}
            onClick={(e) => e.stopPropagation()}
            aria-label="Edit card title"
          />
        ) : (
          <>
            <span
              className={styles.dragHandle}
              {...listeners}
              {...attributes}
              aria-label="Drag to move"
            >
              <GripIcon />
            </span>
            <button
              type="button"
              className={styles.titleButton}
              onClick={() => setEditing(true)}
              aria-label={`Edit "${card.title}"`}
            >
              {card.title}
            </button>
          </>
        )}
        <button
          type="button"
          className={styles.deleteBtn}
          onClick={() => removeCard(card.id)}
          aria-label={`Delete ${card.title}`}
        >
          <TrashIcon />
        </button>
      </div>
    </div>
  );
}

function GripIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <circle cx="9" cy="6" r="1.5" />
      <circle cx="15" cy="6" r="1.5" />
      <circle cx="9" cy="12" r="1.5" />
      <circle cx="15" cy="12" r="1.5" />
      <circle cx="9" cy="18" r="1.5" />
      <circle cx="15" cy="18" r="1.5" />
    </svg>
  );
}

function TrashIcon() {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
    >
      <polyline points="3 6 5 6 21 6" />
      <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
      <line x1="10" y1="11" x2="10" y2="17" />
      <line x1="14" y1="11" x2="14" y2="17" />
    </svg>
  );
}
