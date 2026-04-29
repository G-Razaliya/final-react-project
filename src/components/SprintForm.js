import React, { useState } from 'react';
import '../styles/Forms.scss';

function SprintForm({ onAddSprint }) {
  const [formData, setFormData] = useState({
    name: '',
    goal: '',
    duration: '',
    startDate: '',
    endDate: ''
  });
  const [errors, setErrors] = useState({});

  const calculateDuration = (start, end) => {
    if (start && end) {
      const startDate = new Date(start);
      const endDate = new Date(end);
      if (endDate < startDate) {
        return -1;
      }
      const diffTime = endDate - startDate;
      const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
      return diffDays;
    }
    return null;
  };

  const validateDates = (start, end) => {
    if (start && end) {
      const startDate = new Date(start);
      const endDate = new Date(end);
      if (endDate < startDate) {
        return 'Дата окончания не может быть раньше даты начала';
      }
    }
    return null;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    
    setFormData(prev => {
      const newData = { ...prev, [name]: value };
      
      if (name === 'startDate' || name === 'endDate') {
        const duration = calculateDuration(newData.startDate, newData.endDate);
        if (duration > 0) {
          newData.duration = duration;
        } else if (duration === -1) {
          newData.duration = '';
          setErrors(prevErrors => ({ 
            ...prevErrors, 
            endDate: 'Дата окончания не может быть раньше даты начала' 
          }));
        }
      }
      
      return newData;
    });
    
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const validateForm = () => {
    const newErrors = {};
    
    if (!formData.name.trim()) newErrors.name = 'Имя спринта обязательно';
    if (!formData.goal.trim()) newErrors.goal = 'Цель спринта обязательна';
    if (!formData.startDate) newErrors.startDate = 'Дата начала обязательна';
    if (!formData.endDate) newErrors.endDate = 'Дата окончания обязательна';
    
    const dateError = validateDates(formData.startDate, formData.endDate);
    if (dateError) newErrors.endDate = dateError;
    
    if (!formData.duration && formData.startDate && formData.endDate) {
      newErrors.duration = 'Не удалось рассчитать длительность';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (!validateForm()) return;

    const newSprint = {
      id: Date.now(),
      ...formData,
      createdAt: new Date().toISOString()
    };

    onAddSprint(newSprint);
    
    setFormData({
      name: '',
      goal: '',
      duration: '',
      startDate: '',
      endDate: ''
    });
    
    alert('Спринт "' + newSprint.name + '" успешно создан!');
  };

  const today = new Date().toISOString().split('T')[0];

  return (
    <form className="sprint-form" onSubmit={handleSubmit}>
      <h2>Создание спринта</h2>
      
      <div className="form-group">
        <label>Имя спринта *</label>
        <input
          type="text"
          name="name"
          value={formData.name}
          onChange={handleChange}
          placeholder="Например: Спринт 1 - Основной функционал"
          className={errors.name ? 'error' : ''}
        />
        {errors.name && <span className="error-message">{errors.name}</span>}
      </div>

      <div className="form-group">
        <label>Цель спринта *</label>
        <textarea
          name="goal"
          value={formData.goal}
          onChange={handleChange}
          rows="2"
          placeholder="Какая цель этого спринта? Что должно быть достигнуто?"
          className={errors.goal ? 'error' : ''}
        />
        {errors.goal && <span className="error-message">{errors.goal}</span>}
      </div>

      <div className="form-row">
        <div className="form-group">
          <label>Дата начала *</label>
          <input
            type="date"
            name="startDate"
            value={formData.startDate}
            onChange={handleChange}
            min={today}
            className={errors.startDate ? 'error' : ''}
          />
          {errors.startDate && <span className="error-message">{errors.startDate}</span>}
        </div>

        <div className="form-group">
          <label>Дата окончания *</label>
          <input
            type="date"
            name="endDate"
            value={formData.endDate}
            onChange={handleChange}
            min={formData.startDate || today}
            className={errors.endDate ? 'error' : ''}
          />
          {errors.endDate && <span className="error-message">{errors.endDate}</span>}
        </div>
      </div>

      <div className="form-group">
        <label>Длительность (рассчитывается автоматически)</label>
        <input
          type="text"
          name="duration"
          value={formData.duration ? formData.duration + ' дней' : ''}
          disabled
          className="disabled-field"
        />
        <small className="form-hint">Длительность рассчитается после выбора дат</small>
        {errors.duration && <span className="error-message">{errors.duration}</span>}
      </div>

      <button type="submit" className="submit-btn">
        Создать спринт
      </button>
    </form>
  );
}

export default SprintForm;