import React, { useState, useEffect } from 'react';
import styles from './TaskForm.module.css';

function TaskForm({ onSubmit, initialData, isEditing, onCancel }) {
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    status: 'pending'
  });

  useEffect(() => {
    if (initialData) {
      setFormData({
        title: initialData.title || '',
        description: initialData.description || '',
        status: initialData.status || 'pending'
      });
    }
  }, [initialData]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (!formData.title.trim()) {
      alert('Title is required');
      return;
    }

    if (isEditing && initialData) {
      onSubmit(initialData.id, formData);
    } else {
      onSubmit(formData);
    }

    // Reset form after submission
    setFormData({
      title: '',
      description: '',
      status: 'pending'
    });
  };

  const handleCancelEdit = () => {
    setFormData({
      title: '',
      description: '',
      status: 'pending'
    });
    onCancel();
  };

  return (
    <div className={styles.formContainer}>
      <h2>{isEditing ? 'Edit Task' : 'Create New Task'}</h2>
      <form onSubmit={handleSubmit} className={styles.taskForm}>
        <div className={styles.formGroup}>
          <label htmlFor="title">Title *</label>
          <input
            type="text"
            id="title"
            name="title"
            value={formData.title}
            onChange={handleChange}
            placeholder="Enter task title"
            required
          />
        </div>

        <div className={styles.formGroup}>
          <label htmlFor="description">Description</label>
          <textarea
            id="description"
            name="description"
            value={formData.description}
            onChange={handleChange}
            placeholder="Enter task description (optional)"
            rows="4"
          />
        </div>

        <div className={styles.formGroup}>
          <label htmlFor="status">Status</label>
          <select
            id="status"
            name="status"
            value={formData.status}
            onChange={handleChange}
          >
            <option value="pending">Pending</option>
            <option value="in_progress">In Progress</option>
            <option value="completed">Completed</option>
          </select>
        </div>

        <div className={styles.formActions}>
          <button type="submit" className={styles.btnSubmit}>
            {isEditing ? 'Update Task' : 'Create Task'}
          </button>
          {isEditing && (
            <button 
              type="button" 
              className={styles.btnCancel}
              onClick={handleCancelEdit}
            >
              Cancel
            </button>
          )}
        </div>
      </form>
    </div>
  );
}

export default TaskForm;