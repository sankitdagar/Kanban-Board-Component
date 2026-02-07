import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import type { Card, ColumnId } from '../types/kanban';
import { initialCards } from '../data/mockKanban';

type KanbanContextValue = {
  cards: Card[];
  addCard: (columnId: ColumnId, title?: string) => void;
  removeCard: (cardId: string) => void;
  updateCardTitle: (cardId: string, title: string) => void;
  moveCard: (cardId: string, targetColumnId: ColumnId, targetIndex: number) => void;
  setCards: (cards: Card[]) => void;
};

const KanbanContext = createContext<KanbanContextValue | null>(null);

function makeId() {
  return Math.random().toString(36).slice(2, 11);
}

export function KanbanProvider({ children }: { children: ReactNode }) {
  const [cards, setCards] = useState<Card[]>(initialCards);

  const addCard = useCallback((columnId: ColumnId, title = 'New card') => {
    setCards((prev) => [
      ...prev,
      { id: makeId(), title, columnId },
    ]);
  }, []);

  const removeCard = useCallback((cardId: string) => {
    setCards((prev) => prev.filter((c) => c.id !== cardId));
  }, []);

  const updateCardTitle = useCallback((cardId: string, title: string) => {
    setCards((prev) =>
      prev.map((c) => (c.id === cardId ? { ...c, title } : c))
    );
  }, []);

  const moveCard = useCallback(
    (cardId: string, targetColumnId: ColumnId, targetIndex: number) => {
      setCards((prev) => {
        const card = prev.find((c) => c.id === cardId);
        if (!card) return prev;

        const rest = prev.filter((c) => c.id !== cardId);
        const inTarget = rest.filter((c) => c.columnId === targetColumnId);
        const before = inTarget.slice(0, targetIndex);
        const after = inTarget.slice(targetIndex);
        const newTargetCards = [
          ...before,
          { ...card, columnId: targetColumnId },
          ...after,
        ];

        const colOrder: ColumnId[] = ['todo', 'inProgress', 'done'];
        return colOrder.flatMap((colId) =>
          colId === targetColumnId
            ? newTargetCards
            : rest.filter((c) => c.columnId === colId)
        );
      });
    },
    []
  );

  const value = useMemo(
    () => ({
      cards,
      addCard,
      removeCard,
      updateCardTitle,
      moveCard,
      setCards,
    }),
    [cards, addCard, removeCard, updateCardTitle, moveCard]
  );

  return (
    <KanbanContext.Provider value={value}>
      {children}
    </KanbanContext.Provider>
  );
}

export function useKanban() {
  const ctx = useContext(KanbanContext);
  if (!ctx) throw new Error('useKanban must be used inside KanbanProvider');
  return ctx;
}
