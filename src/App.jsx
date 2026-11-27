import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import Background from './components/Background';
import AppLayout from './components/AppLayout';
import Landing from './pages/Landing';
import Assessment from './pages/Assessment';
import Dashboard from './pages/Dashboard';
import Placeholder from './pages/Placeholder';
import Roadmap from './pages/Roadmap';

export default function App() {
  return (
    <BrowserRouter>
      <Background />
      <Routes>
        <Route path="/" element={<Landing />} />
        <Route path="/assessment" element={<Assessment />} />
        <Route element={<AppLayout />}>
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/roadmap" element={<Roadmap />} />
          <Route path="/progress" element={<Placeholder title="Progress" />} />
        </Route>
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}