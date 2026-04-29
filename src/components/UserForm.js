import React, { useState } from 'react';
import '../styles/Forms.scss';

function UserForm({ onAddUser }) {
  const [formData, setFormData] = useState({
    name: '',
    position: '',
    department: ''
  });
  const [errors, setErrors] = useState({});

  const validateForm = () => {
    const newErrors = {};
    
    if (!formData.name.trim()) newErrors.name = 'ФИО обязательно';
    if (formData.name.trim() && formData.name.trim().length < 5) {
      newErrors.name = 'ФИО должно содержать минимум 5 символов';
    }
    
    if (!formData.position.trim()) newErrors.position = 'Должность обязательна';
    if (!formData.department.trim()) newErrors.department = 'Подразделение обязательно';

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (!validateForm()) return;

    const newUser = {
      id: Date.now(),
      ...formData,
      createdAt: new Date().toISOString()
    };

    onAddUser(newUser);
    
    setFormData({
      name: '',
      position: '',
      department: ''
    });
    
    alert('Пользователь "' + newUser.name + '" успешно добавлен!');
  };

  return (
    <form className="user-form" onSubmit={handleSubmit}>
      <h2>Добавление участника команды</h2>
      
      <div className="form-group">
        <label>ФИО *</label>
        <input
          type="text"
          name="name"
          value={formData.name}
          onChange={handleChange}
          placeholder="Иванов Иван Иванович"
          className={errors.name ? 'error' : ''}
        />
        {errors.name && <span className="error-message">{errors.name}</span>}
      </div>

      <div className="form-group">
        <label>Должность *</label>
        <input
          type="text"
          name="position"
          value={formData.position}
          onChange={handleChange}
          placeholder="Разработчик, Тестировщик, Аналитик и т.д."
          className={errors.position ? 'error' : ''}
        />
        {errors.position && <span className="error-message">{errors.position}</span>}
      </div>

      <div className="form-group">
        <label>Подразделение *</label>
        <input
          type="text"
          name="department"
          value={formData.department}
          onChange={handleChange}
          placeholder="IT, QA, Аналитика, Дизайн и т.д."
          className={errors.department ? 'error' : ''}
        />
        {errors.department && <span className="error-message">{errors.department}</span>}
      </div>

      <button type="submit" className="submit-btn">
        Добавить участника
      </button>
    </form>
  );
}

export default UserForm;