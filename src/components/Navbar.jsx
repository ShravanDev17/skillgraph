import { Link, NavLink, useNavigate } from 'react-router-dom';
import { useSkillGraph } from '../context/useSkillGraph';

export default function Navbar() {
  const navigate = useNavigate();
  const { career, retakeAssessment } = useSkillGraph();

  const retake = () => {
    retakeAssessment();
    navigate('/assessment');
  };

  return (
    <header className="topbar nav">
      <Link to="/" className="brand">
        <span className="brand-dot" />
        SkillGraph
      </Link>

      <nav className="nav-links glass">
        <NavLink to="/dashboard">Dashboard</NavLink>
        <NavLink to="/roadmap">Roadmap</NavLink>
        <NavLink to="/constellation">Constellation</NavLink>
        <NavLink to="/progress">Progress</NavLink>
      </nav>

      <div className="nav-right">
        <span className="nav-career">{career.name}</span>
        <button className="subtle-link" onClick={retake}>
          Retake assessment
        </button>
      </div>
    </header>
  );
}