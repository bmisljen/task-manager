/**
 * Task Manager Application
 * A modern, accessible task management system with local storage persistence
 */

// =====================================
// Dark Mode Management
// =====================================

const DarkMode = {
    /**
     * Initialize dark mode
     */
    init() {
        this.loadPreference();
        this.setupToggle();
    },

    /**
     * Load dark mode preference from localStorage
     */
    loadPreference() {
        const saved = localStorage.getItem('darkMode');
        const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
        const isDark = saved === 'true' ? true : saved === 'false' ? false : prefersDark;
        
        if (isDark) {
            this.enable();
        }
    },

    /**
     * Enable dark mode
     */
    enable() {
        document.documentElement.classList.add('dark-mode');
        localStorage.setItem('darkMode', 'true');
        this.updateToggleIcon();
    },

    /**
     * Disable dark mode
     */
    disable() {
        document.documentElement.classList.remove('dark-mode');
        localStorage.setItem('darkMode', 'false');
        this.updateToggleIcon();
    },

    /**
     * Toggle dark mode
     */
    toggle() {
        if (document.documentElement.classList.contains('dark-mode')) {
            this.disable();
        } else {
            this.enable();
        }
    },

    /**
     * Update toggle button icon
     */
    updateToggleIcon() {
        const toggle = document.getElementById('darkModeToggle');
        const isDark = document.documentElement.classList.contains('dark-mode');
        if (toggle) {
            toggle.querySelector('.toggle-icon').textContent = isDark ? '☀️' : '🌙';
        }
    },

    /**
     * Setup toggle button event listener
     */
    setupToggle() {
        const toggle = document.getElementById('darkModeToggle');
        if (toggle) {
            toggle.addEventListener('click', () => this.toggle());
        }
    },
};

// =====================================
// State Management
// =====================================

const TaskManager = {
    tasks: [],
    currentFilter: 'all',

    /**
     * Initialize the application
     */
    init() {
        DarkMode.init();
        this.loadTasks();
        this.setupEventListeners();
        this.render();
    },

    /**
     * Load tasks from localStorage
     */
    loadTasks() {
        const stored = localStorage.getItem('tasks');
        this.tasks = stored ? JSON.parse(stored) : [];
    },

    /**
     * Save tasks to localStorage
     */
    saveTasks() {
        localStorage.setItem('tasks', JSON.stringify(this.tasks));
    },

    /**
     * Add a new task
     * @param {string} text - Task description
     */
    addTask(text) {
        if (!text.trim()) return;

        const task = {
            id: Date.now(),
            text: text.trim(),
            completed: false,
            createdAt: new Date().toISOString(),
        };

        this.tasks.unshift(task);
        this.saveTasks();
        this.render();
        this.announce(`Task "${text.trim()}" added`);
    },

    /**
     * Delete a task by ID
     * @param {number} id - Task ID
     */
    deleteTask(id) {
        const task = this.tasks.find(t => t.id === id);
        this.tasks = this.tasks.filter(t => t.id !== id);
        this.saveTasks();
        this.render();
        if (task) {
            this.announce(`Task "${task.text}" deleted`);
        }
    },

    /**
     * Toggle task completion status
     * @param {number} id - Task ID
     */
    toggleTask(id) {
        const task = this.tasks.find(t => t.id === id);
        if (task) {
            task.completed = !task.completed;
            this.saveTasks();
            this.render();
            const status = task.completed ? 'completed' : 'uncompleted';
            this.announce(`Task "${task.text}" marked as ${status}`);
        }
    },

    /**
     * Delete all completed tasks
     */
    clearCompleted() {
        const completedCount = this.tasks.filter(t => t.completed).length;
        this.tasks = this.tasks.filter(t => !t.completed);
        this.saveTasks();
        this.render();
        this.announce(`${completedCount} completed task(s) deleted`);
    },

    /**
     * Filter tasks based on current filter
     * @returns {Array} Filtered tasks
     */
    getFilteredTasks() {
        switch (this.currentFilter) {
            case 'completed':
                return this.tasks.filter(t => t.completed);
            case 'active':
                return this.tasks.filter(t => !t.completed);
            case 'all':
            default:
                return this.tasks;
        }
    },

    /**
     * Get task statistics
     * @returns {Object} Stats object
     */
    getStats() {
        const total = this.tasks.length;
        const completed = this.tasks.filter(t => t.completed).length;
        const pending = total - completed;

        return { total, completed, pending };
    },

    /**
     * Announce message for screen readers
     * @param {string} message - Message to announce
     */
    announce(message) {
        const announcement = document.createElement('div');
        announcement.setAttribute('role', 'status');
        announcement.setAttribute('aria-live', 'polite');
        announcement.className = 'sr-only';
        announcement.textContent = message;
        document.body.appendChild(announcement);

        setTimeout(() => {
            document.body.removeChild(announcement);
        }, 1000);
    },

    /**
     * Setup event listeners
     */
    setupEventListeners() {
        const taskForm = document.getElementById('taskForm');
        const taskInput = document.getElementById('taskInput');
        const clearBtn = document.getElementById('clearBtn');
        const filterBtns = document.querySelectorAll('.filter-btn');

        // Form submission
        taskForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const trimmedValue = taskInput.value.trim();
            if (trimmedValue.length === 0) {
            this.announce('Please enter a task description');
            return;
            }
            this.addTask(trimmedValue);
            taskInput.value = '';
            taskInput.focus();
        });

        clearBtn.addEventListener('click', () => {
            if (confirm('Are you sure you want to delete all completed tasks?')) {
                this.clearCompleted();
            }
        });

        // Filter buttons
        filterBtns.forEach(btn => {
            btn.addEventListener('click', (e) => {
                filterBtns.forEach(b => b.classList.remove('active'));
                filterBtns.forEach(b => b.setAttribute('aria-pressed', 'false'));
                e.target.classList.add('active');
                e.target.setAttribute('aria-pressed', 'true');
                this.currentFilter = e.target.dataset.filter;
                this.render();
            });
        });

        // Keyboard shortcuts
        document.addEventListener('keydown', (e) => {
            // Escape key to clear input
            if (e.key === 'Escape' && taskInput === document.activeElement) {
                taskInput.value = '';
            }
        });
    },

    /**
     * Render the entire application
     */
    render() {
        this.renderStats();
        this.renderTasks();
        this.renderClearButton();
    },

    /**
     * Render task statistics
     */
    renderStats() {
        const stats = this.getStats();
        document.getElementById('totalCount').textContent = stats.total;
        document.getElementById('completedCount').textContent = stats.completed;
        document.getElementById('pendingCount').textContent = stats.pending;
    },

    /**
     * Render tasks list
     */
    renderTasks() {
        const tasksList = document.getElementById('tasksList');
        const emptyState = document.getElementById('emptyState');
        const filteredTasks = this.getFilteredTasks();

        // Clear existing tasks
        tasksList.innerHTML = '';

        if (filteredTasks.length === 0) {
            emptyState.style.display = 'block';
            tasksList.style.display = 'none';
            return;
        }

        emptyState.style.display = 'none';
        tasksList.style.display = 'flex';

        filteredTasks.forEach(task => {
            const taskEl = this.createTaskElement(task);
            tasksList.appendChild(taskEl);
        });
    },

    /**
     * Create a task DOM element
     * @param {Object} task - Task object
     * @returns {HTMLElement} Task element
     */
    createTaskElement(task) {
        const li = document.createElement('li');
        li.className = `task-item ${task.completed ? 'completed' : ''}`;
        li.setAttribute('role', 'listitem');

        const checkbox = document.createElement('input');
        checkbox.type = 'checkbox';
        checkbox.className = 'task-checkbox';
        checkbox.checked = task.completed;
        checkbox.setAttribute('aria-label', `Mark "${task.text}" as ${task.completed ? 'incomplete' : 'complete'}`);
        checkbox.addEventListener('change', () => this.toggleTask(task.id));

        const content = document.createElement('div');
        content.className = 'task-content';

        const textEl = document.createElement('span');
        textEl.className = 'task-text';
        textEl.textContent = task.text;

        const timeEl = document.createElement('span');
        timeEl.className = 'task-time';
        timeEl.textContent = this.formatDate(task.createdAt);

        content.appendChild(textEl);
        content.appendChild(timeEl);

        const deleteBtn = document.createElement('button');
        deleteBtn.className = 'task-delete';
        deleteBtn.textContent = '✕';
        deleteBtn.setAttribute('aria-label', `Delete task "${task.text}"`);
        deleteBtn.addEventListener('click', () => {
            if (confirm(`Are you sure you want to delete "${task.text}"?`)) {
                this.deleteTask(task.id);
            }
        });

        li.appendChild(checkbox);
        li.appendChild(content);
        li.appendChild(deleteBtn);

        return li;
    },

    /**
     * Format date to readable string
     * @param {string} isoDate - ISO date string
     * @returns {string} Formatted date
     */
    formatDate(isoDate) {
        const date = new Date(isoDate);
        const now = new Date();
        const diffMs = now - date;
        const diffMins = Math.floor(diffMs / 60000);
        const diffHours = Math.floor(diffMs / 3600000);
        const diffDays = Math.floor(diffMs / 86400000);

        if (diffMins < 1) return 'Just now';
        if (diffMins < 60) return `${diffMins}m ago`;
        if (diffHours < 24) return `${diffHours}h ago`;
        if (diffDays < 7) return `${diffDays}d ago`;

        return date.toLocaleDateString('en-US', {
            month: 'short',
            day: 'numeric',
            year: date.getFullYear() !== now.getFullYear() ? 'numeric' : undefined,
        });
    },

    /**
     * Render clear button state
     */
    renderClearButton() {
        const clearBtn = document.getElementById('clearBtn');
        const hasCompleted = this.tasks.some(t => t.completed);
        clearBtn.disabled = !hasCompleted;
    },
};

// =====================================
// Application Initialization
// =====================================

document.addEventListener('DOMContentLoaded', () => {
    TaskManager.init();
});
