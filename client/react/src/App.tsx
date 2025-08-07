import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router';
import { TasksPage, CreateTaskPage } from './pages';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Redirect root to tasks */}
        <Route path="/" element={<Navigate to="/tasks" replace />} />
        
        {/* Tasks routes */}
        <Route path="/tasks" element={<TasksPage />} />
        <Route path="/tasks/create" element={<CreateTaskPage />} />
        
        {/* Catch all route */}
        <Route path="*" element={
          <div className="min-h-screen bg-gray-50 flex items-center justify-center">
            <div className="text-center">
              <h1 className="text-4xl font-bold text-gray-900 mb-4">404</h1>
              <p className="text-gray-600 mb-4">Page not found</p>
              <a 
                href="/tasks" 
                className="text-blue-600 hover:text-blue-800 font-medium"
              >
                Go back to tasks
              </a>
            </div>
          </div>
        } />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
