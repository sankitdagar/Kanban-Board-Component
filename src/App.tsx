import { KanbanProvider } from './context/KanbanContext';
import { KanbanBoard } from './components';
import './App.css';

export default function App() {
  return (
    <KanbanProvider>
      <div className="app">
        <KanbanBoard />
      </div>
    </KanbanProvider>
  );
}
