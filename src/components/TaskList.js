import React from 'react';
import styles from './TaskList.module.css';

function TaskList({ tasks, onEdit, onDelete }) {
  const getStatusBadge = (status) => {
    const statusClasses = {
      pending: styles.statusPending,
      in_progress: styles.statusInProgress,
      completed: styles.statusCompleted
    };
    
    const statusLabels = {
      pending: 'Pending',
      in_progress: 'In Progress',
      completed: 'Completed'
    };

    return (
      <span className={`${styles.statusBadge} ${statusClasses[status]}`}>
        {statusLabels[status] || status}
      </span>
    );
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  if (tasks.length === 0) {
    return (
      <div className={styles.emptyState}>
        <p>No tasks found. Create your first task!</p>
      </div>
    );
  }

  return (
    <div className={styles.taskList}>
      {tasks.map(task => (
        <div key={task.id} className={styles.taskCard}>
          <div className={styles.taskHeader}>
            <h3 className={styles.taskTitle}>{task.title}</h3>
            {getStatusBadge(task.status)}
          </div>
          
          {task.description && (
            <p className={styles.taskDescription}>{task.description}</p>
          )}
          
          <div className={styles.taskFooter}>
            <span className={styles.taskDate}>
              Created: {formatDate(task.created_at)}
            </span>
            <div className={styles.taskActions}>
              <button 
                className={styles.btnEdit}
                onClick={() => onEdit(task)}
              >
                Edit
              </button>
              <button 
                className={styles.btnDelete}
                onClick={() => onDelete(task.id)}
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

export default TaskList;