import React from 'react';
import styles from './FilterBar.module.css';

function FilterBar({ currentFilter, onFilterChange }) {
  const filters = [
    { value: 'all', label: 'All Tasks' },
    { value: 'pending', label: 'Pending' },
    { value: 'in_progress', label: 'In Progress' },
    { value: 'completed', label: 'Completed' }
  ];

  return (
    <div className={styles.filterBar}>
      <h3>Filter by Status:</h3>
      <div className={styles.filterButtons}>
        {filters.map(filter => (
          <button
            key={filter.value}
            className={`${styles.filterBtn} ${
              currentFilter === filter.value ? styles.active : ''
            }`}
            onClick={() => onFilterChange(filter.value)}
          >
            {filter.label}
          </button>
        ))}
      </div>
    </div>
  );
}

export default FilterBar;