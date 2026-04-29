import React, { useState } from 'react';
import TaskForm from '../components/TaskForm';
import SprintForm from '../components/SprintForm';
import UserForm from '../components/UserForm';
import './AdminPanel.scss';

function AdminPanel({ tasks, setTasks, sprint, setSprint, users, setUsers }) {
  const [activeTab, setActiveTab] = useState('task');

  const addTask = (newTask) => {
    setTasks([...tasks, newTask]);
  };

  const addSprint = (newSprint) => {
    setSprint(newSprint);
  };

  const addUser = (newUser) => {
    setUsers([...users, newUser]);
  };

  const deleteTask = (taskId) => {
    if (window.confirm('Вы уверены, что хотите удалить эту задачу?')) {
      setTasks(tasks.filter(task => task.id !== taskId));
    }
  };

  const deleteUser = (userId) => {
    if (window.confirm('Вы уверены, что хотите удалить этого пользователя?')) {
      setUsers(users.filter(user => user.id !== userId));
    }
  };

  return (
    <div className="admin-panel">
      <h1>Панель администратора</h1>
      
      {/* Вкладки */}
      <div className="tabs">
        <button 
          className={activeTab === 'task' ? 'active' : ''} 
          onClick={() => setActiveTab('task')}
        >
          Создать задачу
        </button>
        <button 
          className={activeTab === 'sprint' ? 'active' : ''} 
          onClick={() => setActiveTab('sprint')}
        >
          Создать спринт
        </button>
        <button 
          className={activeTab === 'user' ? 'active' : ''} 
          onClick={() => setActiveTab('user')}
        >
          Добавить участника
        </button>
        <button 
          className={activeTab === 'manage' ? 'active' : ''} 
          onClick={() => setActiveTab('manage')}
        >
          Управление
        </button>
      </div>

      {/* Формы */}
      <div className="form-container">
        {activeTab === 'task' && (
          <TaskForm 
            onAddTask={addTask} 
            sprint={sprint} 
            users={users} 
          />
        )}
        {activeTab === 'sprint' && (
          <SprintForm onAddSprint={addSprint} />
        )}
        {activeTab === 'user' && (
          <UserForm onAddUser={addUser} />
        )}
        {activeTab === 'manage' && (
          <div className="manage-section">
            <div className="manage-block">
              <h3>Существующие задачи</h3>
              {tasks.length === 0 ? (
                <p>Нет созданных задач</p>
              ) : (
                <div className="items-list">
                  {tasks.map(task => (
                    <div key={task.id} className="list-item">
                      <div className="item-info">
                        <span className="item-id">{task.id}</span>
                        <span className="item-title">{task.title}</span>
                        <span className="item-status">{task.status}</span>
                      </div>
                      <button 
                        className="delete-btn"
                        onClick={() => deleteTask(task.id)}
                      >
                        Удалить
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div className="manage-block">
              <h3>Участники команды</h3>
              {users.length === 0 ? (
                <p>Нет добавленных участников</p>
              ) : (
                <div className="items-list">
                  {users.map(user => (
                    <div key={user.id} className="list-item">
                      <div className="item-info">
                        <span className="item-name">{user.name}</span>
                        <span className="item-position">{user.position}</span>
                        <span className="item-department">{user.department}</span>
                      </div>
                      <button 
                        className="delete-btn"
                        onClick={() => deleteUser(user.id)}
                      >
                        Удалить
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {sprint && (
              <div className="manage-block">
                <h3>Текущий спринт</h3>
                <div className="sprint-info">
                  <p><strong>Название:</strong> {sprint.name}</p>
                  <p><strong>Цель:</strong> {sprint.goal}</p>
                  <p><strong>Длительность:</strong> {sprint.duration} дней</p>
                  <p><strong>Дата начала:</strong> {sprint.startDate}</p>
                  <p><strong>Дата окончания:</strong> {sprint.endDate}</p>
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

export default AdminPanel;