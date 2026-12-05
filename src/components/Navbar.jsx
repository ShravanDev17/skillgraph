import { NavLink, useNavigate } from 'react-router-dom';
import Brand from './Brand';
import { useSkillGraph } from '../context/useSkillGraph';

const shortcut = /Mac|iPhone|iPad/i.test(navigator.userAgent) ? '⌘K' : 'Ctrl K';

export default function Navbar({ onSearch }) {
  const navigate = useNavigate();
  const { career, retakeAssessment } = useSkillGraph();

  const retake = () => {
    retakeAssessment();
    navigate('/assessment');
  };

  return (
    <header className="topbar nav">
      <Brand />

      <nav className="nav-links glass">
        <NavLink to="/dashboard">Dashboard</NavLink>
        <NavLink to="/roadmap">Roadmap</NavLink>
        <NavLink to="/constellation">Constellation</NavLink>
        <NavLink to="/progress">Progress</NavLink>
      </nav>

      <div className="nav-right">
        <button className="search-btn" onClick={onSearch} aria-label="Search skills and pages">
          <span>Search</span>
          <kbd>{shortcut}</kbd>
        </button>
        <span className="nav-career">{career.name}</span>
        <button className="subtle-link" onClick={retake}>
          Retake assessment
        </button>
      </div>
    </header>
  );
}