import { useSkillGraph } from '../context/useSkillGraph';

export default function Placeholder({ title }) {
  const { career } = useSkillGraph();

  return (
    <div className="glass" style={{ padding: 40, marginTop: 24 }}>
      <h2>{title}</h2>
      <p style={{ color: 'var(--muted)', marginTop: 12 }}>
        Selected career: {career ? career.name : 'none'}
      </p>
    </div>
  );
}