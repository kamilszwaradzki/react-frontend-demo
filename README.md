# React Frontend Demo

![React](https://img.shields.io/badge/React-18.2.0-61dafb?logo=react)
![Node](https://img.shields.io/badge/Node-18+-339933?logo=node.js)
![License](https://img.shields.io/badge/License-MIT-blue)

A modern task management dashboard built with React 18. Features a clean UI with task filtering, CRUD operations, and real-time API integration.

## Features

- Complete task management (Create, Read, Update, Delete)
- Filter tasks by status (All, Pending, In Progress, Completed)
- Responsive design with CSS Modules
- Modern React hooks (useState, useEffect)
- RESTful API integration
- Fast development with React Scripts

## Prerequisites

- Node.js 18+ and npm
- Backend API running (Laravel or Go)

## Installation

### Local Development

1. **Clone the repository**
```bash
git clone https://github.com/kamilszwaradzki/react-frontend-demo.git
cd react-frontend-demo
```

2. **Install dependencies**
```bash
npm install
```

3. **Configure API endpoint**

Edit `src/TaskDashboard.js` and set your backend URL:
```javascript
const API_URL = 'http://localhost:8080/api'; // For Go backend
// or
const API_URL = 'http://localhost:8000/api'; // For Laravel backend
```

4. **Start development server**
```bash
npm start
```

Application will open at `http://localhost:3000`

### Docker

1. **Build the image**
```bash
docker build -t react-task-app .
```

2. **Run the container**
```bash
docker run -p 3000:3000 react-task-app
```

## Project Structure

```
src/
├── App.js                      # Main application component
├── App.css                     # Global styles
├── TaskDashboard.js            # Main dashboard container
├── TaskDashboard.module.css    # Dashboard styles
├── components/
│   ├── TaskList.js             # Task list display
│   ├── TaskList.module.css
│   ├── TaskForm.js             # Task creation/edit form
│   ├── TaskForm.module.css
│   ├── FilterBar.js            # Status filter controls
│   └── FilterBar.module.css
├── index.js                    # Application entry point
└── index.css                   # Base styles
```

## Available Scripts

### `npm start`
Runs the app in development mode. Open [http://localhost:3000](http://localhost:3000) to view it in the browser.

### `npm run build`
Builds the app for production to the `build` folder. Optimizes the build for best performance.

### `npm test`
Launches the test runner in interactive watch mode.

### `npm run eject`
**Note: this is a one-way operation. Once you eject, you can't go back!**

## API Integration

The application expects the following API endpoints:

- `GET /api/tasks` - Fetch all tasks
- `POST /api/tasks` - Create new task
- `PUT /api/tasks/:id` - Update task
- `DELETE /api/tasks/:id` - Delete task

### Request/Response Format

**Create Task (POST /api/tasks)**
```json
{
  "title": "Task title",
  "description": "Task description",
  "status": "pending"
}
```

**Response**
```json
{
  "success": true,
  "data": {
    "id": 1,
    "title": "Task title",
    "description": "Task description",
    "status": "pending",
    "created_at": "2024-01-04T10:00:00Z"
  }
}
```

## Authentication

### For Laravel Backend (with Sanctum)
The app expects an authentication token stored in localStorage:
```javascript
localStorage.setItem('auth_token', 'your-token-here');
```

### For Go Backend
No authentication required (stateless API).

## Troubleshooting

### CORS Errors

If you see CORS errors in the console:

1. **Remove proxy from package.json** if present
2. **Restart the development server** after any package.json changes
3. **Ensure backend has CORS enabled** (check backend documentation)
4. **Clear browser cache** or use incognito mode

### API Connection Issues

1. Verify backend is running on the correct port
2. Check `API_URL` in `TaskDashboard.js`
3. Open browser DevTools (F12) → Network tab to inspect requests
4. Test API directly: `curl http://localhost:8080/api/tasks`

### Port Already in Use

If port 3000 is occupied:
```bash
# Kill process on port 3000 (Linux/Mac)
lsof -ti:3000 | xargs kill -9

# Or run on different port
PORT=3001 npm start
```

## Customization

### Changing Styles

Edit the respective `.module.css` files:
- `TaskDashboard.module.css` - Main layout and colors
- `TaskList.module.css` - Task cards appearance
- `TaskForm.module.css` - Form styling
- `FilterBar.module.css` - Filter buttons

### Adding New Features

1. Create new components in `src/components/`
2. Import and use in `TaskDashboard.js`
3. Follow the existing pattern of props and state management

## Related Projects

- [Laravel Backend Demo](../php-backend-demo) - PHP REST API
- [Go Backend Demo](../go-backend-demo) - Go REST API

## Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## License

This project is licensed under the MIT License.

## Author

Kamil Szwaradzki