import React, { useState } from 'react';
import '../styles/Forms.scss';

function TaskForm({ onAddTask, sprint, users }) {
  const [formData, setFormData] = useState({
    title: '',
    subtitle: '',
    author: '',
    executor: '',
    timeEstimate: '',
    description: '',
    comments: '',
    observers: ''
  });
  
  const [errors, setErrors] = useState({});
  const [remainingTime, setRemainingTime] = useState(null);

  const generateTaskId = () => {
    const letters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
    const letter1 = letters[Math.floor(Math.random() * 26)];
    const letter2 = letters[Math.floor(Math.random() * 26)];
    const numberPart = Math.floor(Math.random() * 9000) + 1000;
    return `${letter1}${letter2}-${numberPart}`;
  };

  const validateForm = () => {
    const newErrors = {};
    
    if (!formData.title.trim()) newErrors.title = 'Заголовок обязателен';
    if (!formData.subtitle.trim()) newErrors.subtitle = 'Подзаголовок обязателен';
    if (!formData.author) newErrors.author = 'Автор обязателен';
    if (!formData.executor) newErrors.executor = 'Исполнитель обязателен';
    if (!formData.timeEstimate) newErrors.timeEstimate = 'Время выполнения обязательно';
    
    if (!formData.description.trim()) {
      newErrors.description = 'Описание обязательно';
    } else if (formData.description.length < 40) {
      newErrors.description = 'Описание должно быть не менее 40 символов (сейчас ' + formData.description.length + ')';
    }
    
    if (formData.comments && formData.comments.length < 40) {
      newErrors.comments = 'Комментарии должны быть не менее 40 символов (сейчас ' + formData.comments.length + ')';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const parseTimeEstimate = (timeStr) => {
    let totalHours = 0;
    const daysMatch = timeStr.match(/(\d+)д/);
    const hoursMatch = timeStr.match(/(\d+)ч/);
    
    if (daysMatch) totalHours += parseInt(daysMatch[1]) * 8;
    if (hoursMatch) totalHours += parseInt(hoursMatch[1]);
    
    if (!daysMatch && !hoursMatch) {
      const justNumber = parseInt(timeStr);
      if (!isNaN(justNumber)) totalHours = justNumber;
    }
    
    return totalHours;
  };

  const checkSprintTime = (timeEstimate) => {
    if (!sprint || !sprint.endDate) {
      return true;
    }

    const totalHours = parseTimeEstimate(timeEstimate);
    
    const endDate = new Date(sprint.endDate);
    const today = new Date();
    const daysLeft = Math.ceil((endDate - today) / (1000 * 60 * 60 * 24));
    const hoursLeft = daysLeft * 8;
    
    if (totalHours > hoursLeft) {
      setRemainingTime('В спринте осталось ' + daysLeft + ' дней (' + hoursLeft + ' часов), а задача требует ' + totalHours + ' часов');
      return false;
    }
    
    setRemainingTime('После добавления задачи в спринте останется примерно ' + (hoursLeft - totalHours) + ' часов');
    return true;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (!validateForm()) return;
    
    if (!checkSprintTime(formData.timeEstimate)) {
      alert('Невозможно создать задачу: время выполнения превышает оставшееся время спринта');
      return;
    }

    const newTask = {
      id: generateTaskId(),
      ...formData,
      status: 'todo',
      createdAt: new Date().toISOString(),
      comments: formData.comments || null,
      observers: formData.observers ? formData.observers.split(',').map(o => o.trim()) : []
    };

    onAddTask(newTask);
    
    setFormData({
      title: '',
      subtitle: '',
      author: '',
      executor: '',
      timeEstimate: '',
      description: '',
      comments: '',
      observers: ''
    });
    setRemainingTime(null);
    
    alert('Задача "' + newTask.title + '" успешно создана! ID: ' + newTask.id);
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
    
    if (name === 'timeEstimate' && value && sprint) {
      checkSprintTime(value);
    }
  };

  return (
    <form className="task-form" onSubmit={handleSubmit}>
      <h2>Создание новой задачи</h2>
      <p className="form-hint">Поля со звездочкой обязательны для заполнения</p>
      
      <div className="form-group">
        <label>Заголовок *</label>
        <input
          type="text"
          name="title"
          value={formData.title}
          onChange={handleChange}
          placeholder="Например: Исправить баг в авторизации"
          className={errors.title ? 'error' : ''}
        />
        {errors.title && <span className="error-message">{errors.title}</span>}
      </div>

      <div className="form-group">
        <label>Подзаголовок *</label>
        <input
          type="text"
          name="subtitle"
          value={formData.subtitle}
          onChange={handleChange}
          placeholder="Краткое описание сути задачи"
          className={errors.subtitle ? 'error' : ''}
        />
        {errors.subtitle && <span className="error-message">{errors.subtitle}</span>}
      </div>

      <div className="form-row">
        <div className="form-group">
          <label>Автор *</label>
          <select
            name="author"
            value={formData.author}
            onChange={handleChange}
            className={errors.author ? 'error' : ''}
          >
            <option value="">Выберите автора</option>
            {users.map(user => (
              <option key={user.id} value={user.name}>{user.name} ({user.position})</option>
            ))}
          </select>
          {errors.author && <span className="error-message">{errors.author}</span>}
        </div>

        <div className="form-group">
          <label>Исполнитель *</label>
          <select
            name="executor"
            value={formData.executor}
            onChange={handleChange}
            className={errors.executor ? 'error' : ''}
          >
            <option value="">Выберите исполнителя</option>
            {users.map(user => (
              <option key={user.id} value={user.name}>{user.name} ({user.position})</option>
            ))}
          </select>
          {errors.executor && <span className="error-message">{errors.executor}</span>}
        </div>
      </div>

      <div className="form-group">
        <label>Время выполнения *</label>
        <input
          type="text"
          name="timeEstimate"
          value={formData.timeEstimate}
          onChange={handleChange}
          placeholder="Примеры: 6ч, 1д, 1д.6ч, 14ч"
          className={errors.timeEstimate ? 'error' : ''}
        />
        <small className="form-hint">1 день = 8 часов работы</small>
        {errors.timeEstimate && <span className="error-message">{errors.timeEstimate}</span>}
        {remainingTime && (
          <div className={remainingTime.includes('В спринте осталось') ? 'time-warning' : 'time-success'}>
            {remainingTime}
          </div>
        )}
      </div>

      <div className="form-group">
        <label>Описание задачи * (минимум 40 символов)</label>
        <textarea
          name="description"
          value={formData.description}
          onChange={handleChange}
          rows="4"
          placeholder="Подробно опишите задачу. Что нужно сделать? Какие есть требования?"
          className={errors.description ? 'error' : ''}
        />
        <div className="char-counter">
          <span className={formData.description.length >= 40 ? 'valid' : 'invalid'}>
            {formData.description.length}/40 символов
          </span>
        </div>
        {errors.description && <span className="error-message">{errors.description}</span>}
      </div>

      <div className="form-group">
        <label>Дополнительные комментарии</label>
        <textarea
          name="comments"
          value={formData.comments}
          onChange={handleChange}
          rows="3"
          placeholder="Любые дополнительные замечания или пояснения (если есть, то минимум 40 символов)"
          className={errors.comments ? 'error' : ''}
        />
        {errors.comments && <span className="error-message">{errors.comments}</span>}
      </div>

      <div className="form-group">
        <label>Наблюдатели</label>
        <input
          type="text"
          name="observers"
          value={formData.observers}
          onChange={handleChange}
          placeholder="Имена через запятую (например: Иван, Петр, Мария)"
        />
        <small className="form-hint">Эти люди будут получать уведомления об изменениях задачи</small>
      </div>

      <div className="form-group preview-id">
        <label>ID задачи (сгенерируется автоматически)</label>
        <div className="id-preview">
          Пример: {generateTaskId()}
        </div>
      </div>

      <button type="submit" className="submit-btn">
        Создать задачу
      </button>
    </form>
  );
}

export default TaskForm;