import { Navigate, Outlet } from 'react-router-dom';
import Navbar from './Navbar';
import { useSkillGraph } from '../context/useSkillGraph';

export default function AppLayout() {
  const { career, assessmentComplete } = useSkillGraph();

  if (!career) return <Navigate to="/" replace />;
  if (!assessmentComplete) return <Navigate to="/assessment" replace />;

  return (
    <div className="page">
      <Navbar />
      <Outlet />
    </div>
  );
}