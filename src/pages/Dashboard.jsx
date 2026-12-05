import { useState } from 'react';
import ProgressRing from '../components/ProgressRing';
import SkillPanel from '../components/SkillPanel';
import { useSkillGraph } from '../context/useSkillGraph';

const statusLabel = {
  strong: 'Strong',
  learning: 'Learning',
  gap: 'Gap',
  locked: 'Locked',
};

const levelLabel = { none: 'None', learning: 'Learning', strong: 'Strong' };

function focusReason(focus) {
  if (focus.prereqs.length === 0) {
    return 'A foundational skill with no prerequisites, so it is the best place to build from.';
  }
  if (focus.ready) {
    return 'All of its prerequisites are Strong, so you are fully ready to take this on.';
  }
  return 'Its prerequisites are already underway, so you can start without waiting.';
}

export default function Dashboard() {
  const { career, analysis, celebration } = useSkillGraph();
  const [panelOpen, setPanelOpen] = useState(false);
  const { overall, counts, focus, gaps, goals, skills, stages, allComplete } = analysis;

  const stageName = Object.fromEntries(stages.map((stage) => [stage.id, stage.name]));

  const stats = [
    { key: 'strong', label: 'Strong', hint: 'Confident' },
    { key: 'learning', label: 'Learning', hint: 'In progress' },
    { key: 'gap', label: 'Gaps', hint: 'Ready to start' },
    { key: 'locked', label: 'Locked', hint: 'Needs prerequisites' },
  ];

  return (
    <div className="dash">
      <section className="dash-hero glass fade-up">
        <div>
          <span className="pill">Your personal command center</span>
          <h1>
            Your <span className="gradient-text">{career.name}</span> journey
          </h1>
          <p>
            {counts.strong} of {skills.length} skills mastered. Everything here is calculated
            from your assessment.
          </p>
        {panelOpen && focus && <SkillPanel skillId={focus.id} onClose={() => setPanelOpen(false)} />}
        </div>
        <ProgressRing value={overall} />
      </section>

      <section className="stat-grid fade-up delay-1">
        {stats.map((stat) => (
          <div key={stat.key} className={`stat glass stat-${stat.key}`}>
            <span className="stat-number">{counts[stat.key]}</span>
            <span className="stat-label">{stat.label}</span>
            <span className="stat-hint">{stat.hint}</span>
          </div>
        ))}
      </section>

      <section className="split fade-up delay-2">
        <div className="focus-card glass">
          <span className="eyebrow">Focus this week</span>
          {allComplete || !focus ? (
            <>
              <h2>You have completed every skill.</h2>
              <p>
                Every skill in the {career.name} path is Strong. Time to build, ship, and apply
                for roles.
              </p>
            </>
          ) : (
            <>
              <h2>{focus.name}</h2>
              <span className="focus-stage">{stageName[focus.stageId]}</span>
              <p>{focusReason(focus)}</p>
              <button className="btn btn-primary focus-btn" onClick={() => setPanelOpen(true)}>
                Open lectures and resources
              </button>
            </>
          )}
        </div>

        <div className="gaps-card glass">
          <span className="eyebrow">Current skill gaps</span>
          {gaps.length === 0 ? (
            <p className="muted">No open gaps right now.</p>
          ) : (
            <ul className="gap-list">
              {gaps.map((gap) => (
                <li key={gap.id}>
                  <span>{gap.name}</span>
                  <small>{stageName[gap.stageId]}</small>
                </li>
              ))}
            </ul>
          )}
          {counts.locked > 0 && (
            <p className="muted small">
              {counts.locked} more {counts.locked === 1 ? 'skill is' : 'skills are'} locked until
              prerequisites are started.
            </p>
          )}
        </div>
      </section>

      <section className="dash-section fade-up delay-3">
        <h3>Career goals</h3>
        <div className="goal-grid">
          {goals.map((goal) => (
            <div key={goal.id} className="goal glass">
              <div className="goal-top">
                <span>{goal.title}</span>
                <strong>{goal.progress}%</strong>
              </div>
              <div className="bar">
                <div className="bar-fill" style={{ width: `${goal.progress}%` }} />
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="dash-section">
        <h3>Skill overview</h3>
        <div className="skill-grid">
          {skills.map((skill) => (
            <div
              key={skill.id}
              className={`skill-card glass status-${skill.status} ${skill.isFocus ? 'is-focus' : ''} ${celebration.unlocked.includes(skill.id) ? 'is-unlocked' : ''} ${celebration.mastered.includes(skill.id) ? 'is-mastered' : ''}`}
            >
              <div className="skill-card-top">
                <span className={`badge badge-${skill.status}`}>{statusLabel[skill.status]}</span>
                {skill.isFocus && <span className="focus-tag">Focus</span>}
              </div>
              <h4>{skill.name}</h4>
              <p className="skill-sub">
                {skill.locked
                  ? `Needs ${skill.missingPrereqs.join(', ')}`
                  : stageName[skill.stageId]}
              </p>
              {skill.locked && (
                <p className="skill-saved">Your answer: {levelLabel[skill.level]}</p>
              )}
              <div className="bar">
                <div className="bar-fill" style={{ width: `${skill.progress}%` }} />
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}