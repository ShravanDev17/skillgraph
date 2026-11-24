import { useState } from 'react';
import { Link, Navigate, useNavigate } from 'react-router-dom';
import { useSkillGraph } from '../context/useSkillGraph';

const options = [
  { level: 'none', title: 'None', text: "I haven't learned this skill", value: '0%' },
  { level: 'learning', title: 'Learning', text: "I'm currently learning this skill", value: '50%' },
  { level: 'strong', title: 'Strong', text: "I'm confident in this skill", value: '100%' },
];

export default function Assessment() {
  const navigate = useNavigate();
  const { career, answers, setAnswer, finishAssessment } = useSkillGraph();
  const [step, setStep] = useState(0);

  if (!career) return <Navigate to="/" replace />;

  const skills = career.stages.flatMap((stage) =>
    stage.skills.map((skill) => ({ ...skill, stageName: stage.name }))
  );
  const nameOf = Object.fromEntries(skills.map((s) => [s.id, s.name]));

  const skill = skills[step];
  const selected = answers[skill.id];
  const isLast = step === skills.length - 1;
  const percent = Math.round(((step + 1) / skills.length) * 100);

  const prereqText = skill.prereqs.length
    ? `Builds on ${skill.prereqs.map((id) => nameOf[id]).join(', ')}`
    : 'No prerequisites. A great place to start.';

  const next = () => {
    if (isLast) {
      finishAssessment();
      navigate('/dashboard');
    } else {
      setStep(step + 1);
    }
  };

  return (
    <div className="page">
      <header className="topbar">
        <Link to="/" className="brand">
          <span className="brand-dot" />
          SkillGraph
        </Link>
        <span className="topbar-link">{career.name}</span>
      </header>

      <div className="assess-wrap">
        <div className="progress-meta">
          <span>Step {step + 1} of {skills.length}</span>
          <span>{percent}%</span>
        </div>
        <div className="progress-track">
          <div className="progress-fill" style={{ width: `${percent}%` }} />
        </div>

        <div key={skill.id} className="assess-card glass fade-up">
          <span className="stage-label">{skill.stageName}</span>
          <h2>{skill.name}</h2>
          <p className="prereq-note">{prereqText}</p>

          <div className="options">
            {options.map((option) => (
              <button
                key={option.level}
                className={`option ${selected === option.level ? 'selected' : ''}`}
                onClick={() => setAnswer(skill.id, option.level)}
              >
                <span className="option-value">{option.value}</span>
                <span className="option-title">{option.title}</span>
                <span className="option-text">{option.text}</span>
              </button>
            ))}
          </div>
        </div>

        <div className="assess-actions">
          <button
            className="btn btn-ghost"
            onClick={() => setStep(step - 1)}
            disabled={step === 0}
          >
            Back
          </button>
          <button className="btn btn-primary" onClick={next} disabled={!selected}>
            {isLast ? 'Finish' : 'Next'}
          </button>
        </div>
      </div>
    </div>
  );
}