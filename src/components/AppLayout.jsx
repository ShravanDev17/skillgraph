import { useEffect, useState } from 'react';
import { Navigate, Outlet } from 'react-router-dom';
import Navbar from './Navbar';
import Celebrations from './Celebrations';
import CommandPalette from './CommandPalette';
import SkillPanel from './SkillPanel';
import { useSkillGraph } from '../context/useSkillGraph';

export default function AppLayout() {
  const { career, assessmentComplete } = useSkillGraph();
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [openSkill, setOpenSkill] = useState(null);

  useEffect(() => {
    const onKey = (event) => {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault();
        setPaletteOpen((open) => !open);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  if (!career) return <Navigate to="/" replace />;
  if (!assessmentComplete) return <Navigate to="/assessment" replace />;

  return (
    <div className="page">
      <Navbar onSearch={() => setPaletteOpen(true)} />
      <Outlet />
      <Celebrations />
      <CommandPalette
        open={paletteOpen}
        onClose={() => setPaletteOpen(false)}
        onOpenSkill={(id) => setOpenSkill(id)}
      />
      {openSkill && <SkillPanel skillId={openSkill} onClose={() => setOpenSkill(null)} />}
    </div>
  );
}