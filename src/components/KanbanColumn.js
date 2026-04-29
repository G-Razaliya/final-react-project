import React from 'react';
import TaskCard from './TaskCard';
import '../styles/KanbanColumn.scss';

function KanbanColumn({ title, tasks, status, onDragOver, onDrop, onDragStart }) {
  
  const handleDragOver = (e) => {
    e.preventDefault();
    if (onDragOver) {
      onDragOver(e);
    }
  };

  const handleDrop = (e) => {
    e.preventDefault();
    if (onDrop) {
      onDrop(status);
    }
  };

  const getColumnClass = () => {
    switch (status) {
      case 'todo':
        return 'column-todo';
      case 'inProgress':
        return 'column-progress';
      case 'review':
        return 'column-review';
      case 'done':
        return 'column-done';
      default:
        return 'column-todo';
    }
  };

  return (
    <div 
      className={`kanban-column ${getColumnClass()}`}
      onDragOver={handleDragOver}
      onDrop={handleDrop}
    >
      <div className="column-header">
        <h3>{title}</h3>
        <span className="task-count">{tasks.length}</span>
      </div>
      
      <div className="column-tasks">
        {tasks.length === 0 ? (
          <div className="empty-column">
            <p>Нет задач</p>
            <small>Перетащите задачу сюда</small>
          </div>
        ) : (
          tasks.map(task => (
            <TaskCard 
              key={task.id} 
              task={task} 
              onDragStart={onDragStart}
            />
          ))
        )}
      </div>
    </div>
  );
}

export default KanbanColumn;