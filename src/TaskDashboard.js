import React, { useState, useEffect } from 'react';
import TaskList from './components/TaskList';
import TaskForm from './components/TaskForm';
import FilterBar from './components/FilterBar';
import './TaskDashboard.module.css';

const API_URL = 'http://172.17.0.3/api';

function TaskDashboard() {
    const [tasks, setTasks] = useState([]);
    const [filteredTasks, setFilteredTasks] = useState([]);
    const [filter, setFilter] = useState('all');
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);
    const [editingTask, setEditingTask] = useState(null);

    // Fetch tasks from API
    useEffect(() => {
        fetchTasks();
    }, []);

    // Apply filter when tasks or filter changes
    useEffect(() => {
        applyFilter();
    }, [tasks, filter]);

    const fetchTasks = async () => {
        setLoading(true);
        setError(null);
        try {
            const token = localStorage.getItem('auth_token');
            const response = await fetch(`${API_URL}/tasks`, {
                headers: {
                    'Authorization': `Bearer ${token}`,
                    'Content-Type': 'application/json'
                }
            });

            if (!response.ok) throw new Error('Failed to fetch tasks');

            const data = await response.json();
            setTasks(data.data);
        } catch (err) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };

    const applyFilter = () => {
        if (filter === 'all') {
            setFilteredTasks(tasks);
        } else {
            setFilteredTasks(tasks.filter(task => task.status === filter));
        }
    };

    const handleAddTask = async (taskData) => {
        try {
            const token = localStorage.getItem('auth_token');
            const response = await fetch(`${API_URL}/tasks`, {
                method: 'POST',
                headers: {
                    'Authorization': `Bearer ${token}`,
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(taskData)
            });

            if (!response.ok) throw new Error('Failed to create task');

            const data = await response.json();
            setTasks([data.data, ...tasks]);
        } catch (err) {
            setError(err.message);
        }
    };

    const handleUpdateTask = async (id, taskData) => {
        try {
            const token = localStorage.getItem('auth_token');
            const response = await fetch(`${API_URL}/tasks/${id}`, {
                method: 'PUT',
                headers: {
                    'Authorization': `Bearer ${token}`,
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(taskData)
            });

            if (!response.ok) throw new Error('Failed to update task');

            const data = await response.json();
            setTasks(tasks.map(t => t.id === id ? data.data : t));
            setEditingTask(null);
        } catch (err) {
            setError(err.message);
        }
    };

    const handleDeleteTask = async (id) => {
        if (!window.confirm('Are you sure you want to delete this task?')) return;

        try {
            const token = localStorage.getItem('auth_token');
            const response = await fetch(`${API_URL}/tasks/${id}`, {
                method: 'DELETE',
                headers: {
                    'Authorization': `Bearer ${token}`,
                    'Content-Type': 'application/json'
                }
            });

            if (!response.ok) throw new Error('Failed to delete task');

            setTasks(tasks.filter(t => t.id !== id));
        } catch (err) {
            setError(err.message);
        }
    };

    return (
        <div className="dashboard-container">
        <header className="dashboard-header">
        <h1>Task Dashboard</h1>
        </header>

        {error && (
            <div className="error-message">
            {error}
            <button onClick={() => setError(null)}>×</button>
            </div>
        )}

        <TaskForm
        onSubmit={editingTask ? handleUpdateTask : handleAddTask}
        initialData={editingTask}
        isEditing={!!editingTask}
        onCancel={() => setEditingTask(null)}
        />

        <FilterBar
        currentFilter={filter}
        onFilterChange={setFilter}
        />

        {loading ? (
            <div className="loading">Loading tasks...</div>
        ) : (
            <TaskList
            tasks={filteredTasks}
            onEdit={setEditingTask}
            onDelete={handleDeleteTask}
            />
        )}
        </div>
    );
}

export default TaskDashboard;
