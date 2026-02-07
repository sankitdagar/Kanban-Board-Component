import {
  DndContext,
  PointerSensor,
  useSensor,
  useSensors,
} from '@dnd-kit/core';
import type { DragEndEvent } from '@dnd-kit/core';
import { useKanban } from '../context/KanbanContext';
import { KanbanColumn } from './KanbanColumn';
import { COLUMNS, COLUMN_IDS, type ColumnId } from '../types/kanban';
import styles from './KanbanBoard.module.css';

export function KanbanBoard() {
  const { cards, moveCard } = useKanban();

  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 8 } })
  );

  function handleDragEnd(event: DragEndEvent) {
    const { active, over } = event;
    if (!over) return;

    const draggedId = String(active.id);
    const overId = String(over.id);
    const draggedCard = cards.find((c) => c.id === draggedId);
    if (!draggedCard) return;

    let toColumn: ColumnId;
    let toIndex: number;

    // dropped on a column (empty area)
    if (COLUMN_IDS.includes(overId as ColumnId)) {
      toColumn = overId as ColumnId;
      const cardsInCol = cards.filter((c) => c.columnId === toColumn);
      toIndex = cardsInCol.length;
    } else {
      // dropped on another card
      const overCard = cards.find((c) => c.id === overId);
      if (!overCard) return;
      toColumn = overCard.columnId;
      const cardsInCol = cards.filter((c) => c.columnId === toColumn);
      toIndex = cardsInCol.findIndex((c) => c.id === overId);
      if (toIndex < 0) return;
      // same column reorder: adjust index when moving down
      if (draggedCard.columnId === toColumn) {
        const fromIndex = cardsInCol.findIndex((c) => c.id === draggedId);
        if (fromIndex >= 0 && toIndex > fromIndex) toIndex--;
      }
    }

    moveCard(draggedId, toColumn, toIndex);
  }

  return (
    <DndContext sensors={sensors} onDragEnd={handleDragEnd}>
      <div className={styles.board}>
        {COLUMNS.map((col) => (
          <KanbanColumn
            key={col.id}
            config={col}
            cards={cards.filter((c) => c.columnId === col.id)}
          />
        ))}
      </div>
    </DndContext>
  );
}
