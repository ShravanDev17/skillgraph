import { useState } from 'react';
import { useSkillGraph } from '../context/useSkillGraph';

const statusLabel = {
  strong: 'Strong',
  learning: 'Learning',
  gap: 'Gap',
  locked: 'Locked',
};

const levelLabel = { none: 'None', learning: 'Learning', strong: 'Strong' };

const slug = (text) => text.toLowerCase().replace(/\s+/g, '-');

export default function Progress() {
  const { career, analysis } = useSkillGraph();
  const { stages, skills, overall, counts } = analysis;
  const [filter, setFilter] = useState('all');

  const filters = [
    { key: 'all', label: 'All', count: skills.length },
    { key: 'strong', label: 'Strong', count: counts.strong },
    { key: 'learning', label: 'Learning', count: counts.learning },
    { key: 'gap', label: 'Gap', count: counts.gap },
    { key: 'locked', label: 'Locked', count: counts.locked },
  ];

  const visibleStages = stages
    .map((stage) => ({
      ...stage,
      visible: stage.skills.filter((s) => filter === 'all' || s.status === filter),
    }))
    .filter((stage) => stage.visible.length > 0);

  return (
    <div className="prog">
      <section className="prog-hero glass fade-up">
        <div>
          <span className="pill">Your progress</span>
          <h1>
            Every skill, <span className="gradient-text">in numbers</span>
          </h1>
          <p>
            {counts.strong} of {skills.length} {career.name} skills are Strong. Update your
            assessment and these numbers change instantly.
          </p>
        </div>
        <div className="prog-total">
          <strong>{overall}%</strong>
          <div className="bar">
            <div className="bar-fill" style={{ width: `${overall}%` }} />
          </div>
          <span>overall progress</span>
        </div>
      </section>

      <div className="chips fade-up delay-1">
        {filters.map((item) => (
          <button
            key={item.key}
            className={`chip ${filter === item.key ? 'chip-active' : ''}`}
            onClick={() => setFilter(item.key)}
          >
            {item.label}
            <span>{item.count}</span>
          </button>
        ))}
      </div>

      {visibleStages.length === 0 && (
        <div className="glass prog-empty">No skills in this group right now.</div>
      )}

      {visibleStages.map((stage) => (
        <section key={`${stage.id}-${filter}`} className="prog-stage glass fade-up delay-2">
          <div className="prog-stage-head">
            <div>
              <h3>{stage.name}</h3>
              <p>{stage.description}</p>
            </div>
            <div className="prog-stage-meta">
              <span className={`stage-status status-${slug(stage.status)}`}>{stage.status}</span>
              <strong>{stage.progress}%</strong>
            </div>
          </div>

          <ul className="prog-list">
            {stage.visible.map((skill) => (
              <li key={skill.id} className="prog-row">
                <div className="prog-name">
                  <span>
                    {skill.name}
                    {skill.isFocus && <em className="focus-tag">Next up</em>}
                  </span>
                  {skill.locked && (
                    <small>
                      Needs {skill.missingPrereqs.join(', ')} · Your answer: {levelLabel[skill.level]}
                    </small>
                  )}
                </div>
                <span className={`badge badge-${skill.status}`}>{statusLabel[skill.status]}</span>
                <div className="bar">
                  <div className="bar-fill" style={{ width: `${skill.progress}%` }} />
                </div>
                <strong className="prog-percent">{skill.progress}%</strong>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  );
}