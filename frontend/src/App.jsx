import React from 'react';
import { createBrowserRouter, RouterProvider, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext.jsx';
import ProtectedRoute from './components/ProtectedRoute.jsx';
import Login from './pages/Login.jsx';
import Signup from './pages/Signup.jsx';
import Dashboard from './pages/Dashboard.jsx';
import StudentManagement from './pages/StudentManagement.jsx';
import TeacherManagement from './pages/TeacherManagement.jsx';
import CourseManagement from './pages/CourseManagement.jsx'; // 👈 Isomo rishya ryongewemo hano
import ManageExams from './pages/ManageExams.jsx';
import TakeExam from './pages/TakeExam.jsx';
import ExamReports from './pages/ExamReports.jsx';
import MyResults from './pages/MyResults.jsx';
import CreateAccount from './pages/CreateAccount.jsx';

const router = createBrowserRouter([
  { path: '/login', element: <Login /> },
  { path: '/signup', element: <Signup /> },
  {
    path: '/dashboard',
    element: <ProtectedRoute allowedRoles={['admin', 'teacher', 'student']}><Dashboard /></ProtectedRoute>,
  },
  {
    path: '/create-account',
    element: <ProtectedRoute allowedRoles={['admin']}><CreateAccount /></ProtectedRoute>,
  },
  {
    path: '/students',
    element: <ProtectedRoute allowedRoles={['admin']}><StudentManagement /></ProtectedRoute>,
  },
  {
    path: '/teachers',
    element: <ProtectedRoute allowedRoles={['admin']}><TeacherManagement /></ProtectedRoute>,
  },
  {
    path: '/courses', // 👈 Umuhanda mushya ucunga amasomo nk'uko functional requirement ibivuga
    element: <ProtectedRoute allowedRoles={['admin']}><CourseManagement /></ProtectedRoute>,
  },
  {
    path: '/exams',
    element: <ProtectedRoute allowedRoles={['admin', 'teacher']}><ManageExams /></ProtectedRoute>,
  },
  {
    path: '/take-exam',
    element: <ProtectedRoute allowedRoles={['student']}><TakeExam /></ProtectedRoute>,
  },
  {
    path: '/reports',
    element: <ProtectedRoute allowedRoles={['admin', 'teacher']}><ExamReports /></ProtectedRoute>,
  },
  {
    path: '/my-results',
    element: <ProtectedRoute allowedRoles={['student']}><MyResults /></ProtectedRoute>,
  },
  { path: '*', element: <Navigate to="/login" replace /> },
]);

function App() {
  return (
    <AuthProvider>
      <RouterProvider router={router} />
    </AuthProvider>
  );
}

export default App;