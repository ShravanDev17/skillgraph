import { useNavigate } from 'react-router-dom';
import Brand from '../components/Brand';
import { careers } from '../data/careers';
import { useSkillGraph } from '../context/useSkillGraph'; 

const initials = {
  'data-analyst': 'DA',
  'frontend-developer': 'FE',
  'ux-designer': 'UX',
  'ml-engineer': 'ML',
};

const skillCount = (career) =>
  career.stages.reduce((total, stage) => total + stage.skills.length, 0);

export default function Landing() {
  const navigate = useNavigate();
  const { selectCareer, completed } = useSkillGraph();

  const choose = (id) => {
    selectCareer(id);
    navigate(completed[id] ? '/dashboard' : '/assessment');
  };

  return (
    <div className="page">
      <header className="topbar">
        <Brand />
        <div className="topbar-links">
          <a href="#careers" className="topbar-link">Careers</a>
          <a href="/lily.html" className="topbar-link">About</a>
        </div>
      </header>

      <section className="hero">
        <span className="pill fade-up">SkillGraph v0.2 · Personalized Skill Engine</span>
        <h1 className="fade-up delay-1">
          Know where you stand.
          <br />
          <span className="gradient-text">Learn what's next.</span>
        </h1>
        <p className="fade-up delay-2">
          Tell SkillGraph what you already know. Get a personal map of your strengths, your gaps,
          and the one skill to focus on this week.
        </p>
        <div className="fade-up delay-3">
          <a href="#careers" className="btn btn-primary">Get started</a>
        </div>
      </section>

      <section id="careers">
        <div className="section-head">
          <h2>Choose your path</h2>
          <p>Pick a career. You'll rate your skills, and we'll build the rest.</p>
        </div>

        <div className="career-grid">
          {careers.map((career) => (
            <button
              key={career.id}
              className="career-card glass"
              onClick={() => choose(career.id)}
            >
              <div className="career-icon">{initials[career.id]}</div>
              <h3>{career.name}</h3>
              <p>{career.tagline}</p>
              <div className="career-meta">
                <span>{skillCount(career)} skills</span>
                <span>Start →</span>
              </div>
            </button>
          ))}
        </div>
      </section>

      <footer className="footer">Built with SkillGraph</footer>
    </div>
  );
}