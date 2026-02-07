import { useDroppable } from '@dnd-kit/core';
import { SortableContext, verticalListSortingStrategy } from '@dnd-kit/sortable';
import { useKanban } from '../context/KanbanContext';
import { KanbanCard } from './KanbanCard';
import type { ColumnConfig, Card } from '../types/kanban';
import styles from './KanbanColumn.module.css';

type Props = {
  config: ColumnConfig;
  cards: Card[];
};

export function KanbanColumn({ config, cards }: Props) {
  const { addCard } = useKanban();
  const { setNodeRef, isOver } = useDroppable({ id: config.id });
  const ids = cards.map((c) => c.id);

  return (
    <div
      ref={setNodeRef}
      className={`${styles.column} ${isOver ? styles.columnOver : ''}`}
    >
      <header
        className={styles.header}
        style={{ backgroundColor: config.headerColor }}
      >
        <span className={styles.title}>{config.title}</span>
        <span className={styles.count}>{cards.length}</span>
        <button
          type="button"
          className={styles.addInHeader}
          onClick={() => addCard(config.id)}
          aria-label={`Add card to ${config.title}`}
        >
          <PlusIcon />
        </button>
      </header>
      <div className={styles.body}>
        <SortableContext items={ids} strategy={verticalListSortingStrategy}>
          {cards.map((card) => (
            <KanbanCard key={card.id} card={card} />
          ))}
        </SortableContext>
        <button
          type="button"
          className={styles.addCardBtn}
          onClick={() => addCard(config.id)}
        >
          <PlusIcon />
          Add Card
        </button>
      </div>
    </div>
  );
}

function PlusIcon() {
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
      <line x1="12" y1="5" x2="12" y2="19" />
      <line x1="5" y1="12" x2="19" y2="12" />
    </svg>
  );
}
