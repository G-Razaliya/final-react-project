import React, { useState } from 'react';
import KanbanColumn from '../components/KanbanColumn';
import './ActiveSprint.scss';

function ActiveSprint({ tasks, setTasks, users }) {
  const [filterUser, setFilterUser] = useState('all');
  const [draggedTask, setDraggedTask] = useState(null);

  // Активные задачи (не выполненные)
  const activeTasks = tasks.filter(task => task.status !== 'completed' && task.status !== 'done');
  
  // Фильтруем по выбранному пользователю
  const filteredTasks = filterUser === 'all'
    ? activeTasks
    : activeTasks.filter(task => task.executor === filterUser);

  // Разделяем задачи по колонкам
  const columns = {
    todo: filteredTasks.filter(task => task.status === 'todo' || !task.status),
    inProgress: filteredTasks.filter(task => task.status === 'inProgress'),
    review: filteredTasks.filter(task => task.status === 'review'),
    done: filteredTasks.filter(task => task.status === 'done')
  };

  const handleDragStart = (task) => {
    setDraggedTask(task);
  };

  const handleDragOver = (e) => {
    e.preventDefault();
  };

  const handleDrop = (status) => {
    if (draggedTask) {
      const updatedTasks = tasks.map(task =>
        task.id === draggedTask.id ? { ...task, status: status } : task
      );
      setTasks(updatedTasks);
      setDraggedTask(null);
    }
  };

  return (
    <div className="active-sprint">
      <h1>Активный спринт</h1>
      
      {/* Фильтр по участникам */}
      <div className="filter-section">
        <label>Фильтр по участнику:</label>
        <select value={filterUser} onChange={(e) => setFilterUser(e.target.value)}>
          <option value="all">Все участники</option>
          {users.map(user => (
            <option key={user.id} value={user.name}>{user.name}</option>
          ))}
        </select>
        {filterUser !== 'all' && (
          <button 
            className="clear-filter"
            onClick={() => setFilterUser('all')}
          >
            Очистить фильтр
          </button>
        )}
      </div>

      {/* Канбан доска */}
      <div className="kanban-board">
        <KanbanColumn 
          title="To Do"
          tasks={columns.todo}
          status="todo"
          onDragOver={handleDragOver}
          onDrop={handleDrop}
          onDragStart={handleDragStart}
        />

        <KanbanColumn 
          title="In Progress"
          tasks={columns.inProgress}
          status="inProgress"
          onDragOver={handleDragOver}
          onDrop={handleDrop}
          onDragStart={handleDragStart}
        />

        <KanbanColumn 
          title="Review"
          tasks={columns.review}
          status="review"
          onDragOver={handleDragOver}
          onDrop={handleDrop}
          onDragStart={handleDragStart}
        />

        <KanbanColumn 
          title="Done"
          tasks={columns.done}
          status="done"
          onDragOver={handleDragOver}
          onDrop={handleDrop}
          onDragStart={handleDragStart}
        />
      </div>

      {/* Статистика по спринту */}
      <div className="sprint-stats">
        <div className="stat-item">
          <span className="stat-label">Всего активных задач:</span>
          <span className="stat-value">{activeTasks.length}</span>
        </div>
        <div className="stat-item">
          <span className="stat-label">To Do:</span>
          <span className="stat-value">{columns.todo.length}</span>
        </div>
        <div className="stat-item">
          <span className="stat-label">In Progress:</span>
          <span className="stat-value">{columns.inProgress.length}</span>
        </div>
        <div className="stat-item">
          <span className="stat-label">Review:</span>
          <span className="stat-value">{columns.review.length}</span>
        </div>
        <div className="stat-item">
          <span className="stat-label">Done:</span>
          <span className="stat-value">{columns.done.length}</span>
        </div>
      </div>
    </div>
  );
}

export default ActiveSprint;