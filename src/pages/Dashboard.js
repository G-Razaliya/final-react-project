import React, { useState } from 'react';
import './Dashboard.scss';

function Dashboard({ tasks, users, sprint }) {
  const [filterUser, setFilterUser] = useState('all');
  const [activeTab, setActiveTab] = useState('product');

  // Получаем выполненные задачи (статус completed или done)
  const completedTasks = tasks.filter(task => task.status === 'completed' || task.status === 'done');
  
  // Фильтруем по выбранному пользователю
  const filteredTasks = filterUser === 'all' 
    ? completedTasks 
    : completedTasks.filter(task => task.executor === filterUser);

  return (
    <div className="dashboard">
      <h1>Рабочий стол</h1>
      
      {/* Блок со статистикой */}
      <div className="stats-container">
        <div className="stat-card">
          <h3>Выполненные задачи</h3>
          <p className="stat-number">{completedTasks.length}</p>
        </div>
        
        <div className="stat-card">
          <h3>Всего задач</h3>
          <p className="stat-number">{tasks.length}</p>
        </div>

        {sprint && (
          <div className="stat-card">
            <h3>Текущий спринт</h3>
            <p className="sprint-name">{sprint.name}</p>
            <p>Цель: {sprint.goal}</p>
            <p>Длительность: {sprint.duration} дней</p>
            {sprint.startDate && <p>Дата начала: {sprint.startDate}</p>}
            {sprint.endDate && <p>Дата окончания: {sprint.endDate}</p>}
          </div>
        )}

        {!sprint && (
          <div className="stat-card">
            <h3>Текущий спринт</h3>
            <p className="no-sprint">Нет активного спринта</p>
            <p>Создайте спринт в панели администратора</p>
          </div>
        )}
      </div>

      {/* Вкладки */}
      <div className="tabs">
        <button 
          className={`tab ${activeTab === 'product' ? 'active' : ''}`}
          onClick={() => setActiveTab('product')}
        >
          Product
        </button>
        <button 
          className={`tab ${activeTab === 'backlog' ? 'active' : ''}`}
          onClick={() => setActiveTab('backlog')}
        >
          Backlog
        </button>
      </div>

      {/* Фильтр по пользователю */}
      <div className="filter-section">
        <label>Показать:</label>
        <select value={filterUser} onChange={(e) => setFilterUser(e.target.value)}>
          <option value="all">Вся команда</option>
          {users.map(user => (
            <option key={user.id} value={user.name}>{user.name}</option>
          ))}
        </select>
      </div>

      {/* Список выполненных задач */}
      <div className="completed-list">
        <h2>Выполненные задачи</h2>
        {filteredTasks.length === 0 ? (
          <div className="empty-message">
            <p>Нет выполненных задач</p>
            <small>Задачи появятся здесь после их завершения</small>
          </div>
        ) : (
          filteredTasks.map(task => (
            <div key={task.id} className="task-item">
              <div className="task-header">
                <span className="task-id">{task.id}</span>
                <span className="task-status completed">Выполнено</span>
              </div>
              <h4>{task.title}</h4>
              <p>{task.subtitle}</p>
              <div className="task-meta">
                <span>Исполнитель: {task.executor}</span>
                <span>Время: {task.timeEstimate}</span>
                <span>Автор: {task.author}</span>
              </div>
              {task.description && (
                <div className="task-description-preview">
                  {task.description.length > 100 ? task.description.slice(0, 100) + '...' : task.description}
                </div>
              )}
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default Dashboard;