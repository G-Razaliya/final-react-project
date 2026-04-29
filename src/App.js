import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import Dashboard from './pages/Dashboard';
import ActiveSprint from './pages/ActiveSprint';
import AdminPanel from './pages/AdminPanel';
import './App.css';

function App() {
  // Состояния для хранения данных
  const [tasks, setTasks] = useState([]);
  const [sprint, setSprint] = useState(null);
  const [users, setUsers] = useState([]);

  // Добавляем тестовых пользователей при первом запуске
  React.useEffect(() => {
    if (users.length === 0) {
      setUsers([
        { id: 1, name: 'Иван Иванов', position: 'Разработчик', department: 'IT' },
        { id: 2, name: 'Петр Петров', position: 'Тестировщик', department: 'QA' },
        { id: 3, name: 'Мария Сидорова', position: 'Аналитик', department: 'Аналитика' },
        { id: 4, name: 'Алексей Смирнов', position: 'Дизайнер', department: 'Дизайн' }
      ]);
    }
  }, []);

  return (
    <Router>
      <div className="app">
        <Header />
        
        <main className="main-content">
          <Routes>
            <Route 
              path="/" 
              element={<Dashboard tasks={tasks} users={users} sprint={sprint} />} 
            />
            <Route 
              path="/active-sprint" 
              element={<ActiveSprint tasks={tasks} setTasks={setTasks} users={users} />} 
            />
            <Route 
              path="/admin" 
              element={
                <AdminPanel 
                  tasks={tasks} 
                  setTasks={setTasks} 
                  sprint={sprint} 
                  setSprint={setSprint} 
                  users={users} 
                  setUsers={setUsers} 
                />
              } 
            />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;