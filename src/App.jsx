import { Routes, Route, Navigate } from 'react-router-dom';
import StudentListPage from './pages/StudentListPage';
import StudentDetailPage from './pages/StudentDetailPage';
import StudentFormPage from './pages/StudentFormPage';
import Header from './components/Header';
import Footer from './components/Footer';

export default function App() {
  return (
    <div>
    <Header />
    <Routes>
      <Route path="/" element={<Navigate to="/students" replace />} />
      <Route path="/students" element={<StudentListPage />} />
      <Route path="/students/new" element={<StudentFormPage />} />
      <Route path="/students/:id" element={<StudentDetailPage />} />
      <Route path="/students/:id/edit" element={<StudentFormPage />} />
      <Route path="*" element={<div>404 - Page Not Found</div>} />
    </Routes>
    < Footer />
    </div>
  );
}
