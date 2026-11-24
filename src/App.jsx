import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import Background from './components/Background';
import Landing from './pages/Landing';
import Placeholder from './pages/Placeholder';

export default function App() {
  return (
    <BrowserRouter>
      <Background />
      <Routes>
        <Route path="/" element={<Landing />} />
        <Route path="/assessment" element={<Placeholder title="Assessment" />} />
        <Route path="/dashboard" element={<Placeholder title="Dashboard" />} />
        <Route path="/roadmap" element={<Placeholder title="Roadmap" />} />
        <Route path="/progress" element={<Placeholder title="Progress" />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}