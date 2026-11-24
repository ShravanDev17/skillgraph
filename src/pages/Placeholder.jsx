import { Link } from 'react-router-dom';
import { useSkillGraph } from '../context/useSkillGraph';

export default function Placeholder({ title }) {
  const { career } = useSkillGraph();

  return (
    <div className="page">
      <header className="topbar">
        <Link to="/" className="brand">
          <span className="brand-dot" />
          SkillGraph
        </Link>
      </header>
      <div className="glass" style={{ padding: 40, marginTop: 40 }}>
        <h2>{title}</h2>
        <p style={{ color: 'var(--muted)', marginTop: 12 }}>
          Selected career: {career ? career.name : 'none'}
        </p>
      </div>
    </div>
  );
}