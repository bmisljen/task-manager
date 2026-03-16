# Task Manager Web Application

A modern, accessible task manager built with semantic HTML, responsive CSS, and vanilla JavaScript.

## ✨ Features

### Core Functionality
- ✅ **Add Tasks** - Create new tasks with a simple form
- ✨ **Mark Complete** - Check off tasks as you complete them
- 🗑️ **Delete Tasks** - Remove individual tasks or all completed ones at once
- 🎯 **Filter Tasks** - View all, active, or completed tasks
- 📊 **Statistics** - Real-time count of total, completed, and pending tasks
- 💾 **Persistent Storage** - Tasks are saved to browser's local storage

### Design & UX
- 🎨 **Modern Design** - Clean interface with gradient background
- 📱 **Responsive Layout** - Works perfectly on mobile, tablet, and desktop
- ⚡ **Smooth Animations** - Fade and slide animations for task interactions
- 🎭 **Color Coded** - Visual feedback with custom color palette
- ♿ **Fully Accessible** - WCAG 2.1 compliant with:
  - Semantic HTML markup
  - ARIA labels and roles
  - Screen reader support
  - Keyboard navigation
  - Focus indicators
  - High contrast elements

### Technical Features
- 🏗️ **Separation of Concerns** - HTML, CSS, and JavaScript in separate files
- 📦 **No Dependencies** - Pure vanilla JavaScript, no frameworks required
- 🔒 **Error Handling** - Confirmation dialogs for destructive actions
- ⌨️ **Keyboard Shortcuts** - Press Escape to clear input field
- 🔊 **Screen Reader Announcements** - Live updates announced to assistive technologies
- 🎯 **Semantic HTML** - Proper use of `<header>`, `<main>`, `<footer>`, `<section>`, `<ul>`, etc.

## 🚀 Getting Started

### Quick Start
1. Open `index.html` in your web browser
2. Start adding tasks!

### File Structure
```
task-manager/
├── index.html      # Semantic HTML markup
├── styles.css      # Modern, responsive styling
├── script.js       # Application logic
└── README.md       # Documentation (this file)
```

## 📖 Usage

### Adding a Task
1. Type your task in the input field
2. Press Enter or click "Add Task" button
3. Task appears at the top of the list

### Managing Tasks
- **Complete a Task** - Click the checkbox next to the task
- **Delete a Task** - Click the ✕ button on the task
- **Clear Completed** - Click "Clear Completed" to remove all finished tasks
- **Filter Tasks** - Click All, Active, or Completed to filter the view

### Stats
The statistics panel shows:
- **Total Tasks** - All tasks
- **Completed** - Finished tasks
- **Pending** - Remaining tasks

## ♿ Accessibility Features

### Screen Reader Support
- Proper semantic HTML with headings hierarchy
- ARIA labels on all interactive elements
- Live region announcements for task actions
- Descriptive button labels

### Keyboard Navigation
- Tab through all interactive elements
- Space/Enter to toggle checkboxes and buttons
- Escape to clear input field
- Clear focus indicators for keyboard users

### Visual Accessibility
- High contrast color scheme
- Clear visual focus indicators
- Responsive text sizes
- Proper whitespace and padding
- Color not the only differentiator

## 🎨 Customization

### Colors
Edit the CSS variables in `styles.css` to change the color scheme:
```css
:root {
    --primary: #6366f1;
    --secondary: #ec4899;
    --success: #10b981;
    /* ... more colors ... */
}
```

### Typography
Modify font family or sizes:
```css
:root {
    --font-family: /* your font here */;
    --font-size-base: 1rem;
    /* ... more sizes ... */
}
```

## 📱 Browser Support
- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## 💾 Data Storage
Tasks are automatically saved to your browser's localStorage. They persist even after closing and reopening your browser. To clear all tasks, open browser dev tools and run:
```javascript
localStorage.removeItem('tasks');
```

## 🎯 Best Practices Implemented

### HTML
- Semantic elements (`<header>`, `<main>`, `<section>`, `<footer>`)
- Proper form structure with labels
- Skip to main content link (hidden but accessible)
- Role and ARIA attributes where needed

### CSS
- CSS Variables (Custom Properties) for maintainability
- BEM-like naming convention
- Mobile-first responsive design
- Reduced motion considerations
- Print styles for task printing

### JavaScript
- Object-oriented design pattern
- Clear separation of concerns
- Comments and documentation
- No global variables (contained in TaskManager object)
- Event delegation where appropriate
- Error prevention with confirmations

## 📝 License
This project is open source and free to use.

## 🤝 Contributing
Feel free to modify and improve this application for your needs!

---

Built with ❤️ for productivity
