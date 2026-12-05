import { Link } from 'react-router-dom';

export default function Brand() {
  return (
    <Link to="/" className="brand">
      <img src="/logo.png" alt="" className="brand-logo" />
      SkillGraph
    </Link>
  );
}