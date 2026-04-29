import React from 'react';
import '../styles/TaskCard.scss';

function TaskCard({ task, onDragStart }) {
  
  const handleDragStart = (e) => {
    e.dataTransfer.setData('taskId', task.id);
    if (onDragStart) {
      onDragStart(task);
    }
  };

  const getStatusText = () => {
    switch (task.status) {
      case 'todo':
        return 'To Do';
      case 'inProgress':
        return 'In Progress';
      case 'review':
        return 'Review';
      case 'done':
        return 'Done';
      default:
        return 'To Do';
    }
  };

  const getStatusClass = () => {
    switch (task.status) {
      case 'todo':
        return 'status-todo';
      case 'inProgress':
        return 'status-progress';
      case 'review':
        return 'status-review';
      case 'done':
        return 'status-done';
      default:
        return 'status-todo';
    }
  };

  return (
    <div 
      className="task-card"
      draggable={true}
      onDragStart={handleDragStart}
    >
      <div className="task-card-header">
        <span className={`task-status-badge ${getStatusClass()}`}>
          {getStatusText()}
        </span>
        <span className="task-id">{task.id}</span>
      </div>
      
      <h4 className="task-title">{task.title}</h4>
      <p className="task-subtitle">{task.subtitle}</p>
      
      <div className="task-details">
        <div className="task-detail">
          <span className="detail-label">Исполнитель:</span>
          <span className="detail-value">{task.executor}</span>
        </div>
        <div className="task-detail">
          <span className="detail-label">Автор:</span>
          <span className="detail-value">{task.author}</span>
        </div>
        <div className="task-detail">
          <span className="detail-label">Время:</span>
          <span className="detail-value">{task.timeEstimate}</span>
        </div>
      </div>
      
      {task.description && (
        <div className="task-description">
          <p>{task.description.length > 80 ? task.description.slice(0, 80) + '...' : task.description}</p>
        </div>
      )}
      
      <div className="task-card-footer">
        <span className="drag-hint">Перетащите для смены статуса</span>
      </div>
    </div>
  );
}

export default TaskCard;