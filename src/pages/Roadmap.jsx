import { useLayoutEffect, useRef, useState } from 'react';
import { useSkillGraph } from '../context/useSkillGraph';
import SkillPanel from '../components/SkillPanel';

const statusLabel = {
  strong: 'Strong',
  learning: 'Learning',
  gap: 'Gap',
  locked: 'Locked',
};

const slug = (text) => text.toLowerCase().replace(/\s+/g, '-');

const SCROLL_PER_CARD = 85;

export default function Roadmap() {
  const { career, analysis, celebration } = useSkillGraph();
  const { stages, overall } = analysis;
  const count = stages.length;

  const sectionRef = useRef(null);
  const cardRefs = useRef([]);
  const dotRefs = useRef([]);
  const [openSkill, setOpenSkill] = useState(null);

  useLayoutEffect(() => {
    let frame = null;

    const update = () => {
      frame = null;
      const section = sectionRef.current;
      if (!section) return;

      const rect = section.getBoundingClientRect();
      const total = rect.height - window.innerHeight;
      const raw = total > 0 ? -rect.top / total : 0;
      const progress = Math.min(Math.max(raw, 0), 1) * (count - 1);
      const travel = window.innerHeight * 0.85;

      cardRefs.current.forEach((card, i) => {
        if (!card) return;
        const t = progress - i;
        let y;
        let scale;
        let opacity;
        let dim;

        if (t <= 0) {
          const depth = Math.min(-t, 3.5);
          y = -depth * 26;
          scale = 1 - depth * 0.055;
          opacity = depth > 3 ? Math.max(0, 1 - (depth - 3) * 2) : 1;
          dim = Math.min(depth * 0.22, 0.7);
        } else {
          const leave = Math.min(t, 1);
          y = leave * travel;
          scale = 1 + leave * 0.03;
          opacity = Math.max(0, 1 - leave * 1.25);
          dim = 0;
        }

        card.style.transform = `translate3d(0, ${y}px, 0) scale(${scale})`;
        card.style.opacity = opacity;
        card.style.visibility = opacity <= 0.01 ? 'hidden' : 'visible';
        card.style.setProperty('--dim', dim);
      });

      const active = Math.round(progress);
      dotRefs.current.forEach((dot, i) => {
        if (dot) dot.classList.toggle('active', i === active);
      });
    };

    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    update();
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);

    return () => {
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
      if (frame) cancelAnimationFrame(frame);
    };
  }, [count]);

  const goTo = (index) => {
    const section = sectionRef.current;
    const total = section.offsetHeight - window.innerHeight;
    const top = section.getBoundingClientRect().top + window.scrollY;
    window.scrollTo({ top: top + (index / (count - 1)) * total, behavior: 'smooth' });
  };

  const prereqNote = (skill) => {
    if (skill.locked) return `Needs ${skill.missingPrereqs.join(', ')}`;
    if (skill.prereqs.length === 0) return 'No prerequisites';
    const names = skill.prereqs.map((id) => analysis.skills.find((s) => s.id === id).name);
    return `Builds on ${names.join(', ')}`;
  };

  return (
    <div className="road">
      <section className="road-head fade-up">
        <div>
          <span className="pill">Your learning roadmap</span>
          <h1>
            The <span className="gradient-text">{career.name}</span> path
          </h1>
          <p>
            {count} stages, {overall}% complete. Keep scrolling to move through the journey.
          </p>
          {openSkill && <SkillPanel skillId={openSkill} onClose={() => setOpenSkill(null)} />}
        </div>
      </section>

      <section
        className="stack"
        ref={sectionRef}
        style={{ height: `calc(100vh + ${(count - 1) * SCROLL_PER_CARD}vh)` }}
      >
        <div className="stack-stage">
          <div className="stack-frame">
            {stages.map((stage, index) => (
              <article
                key={stage.id}
                ref={(el) => {
                  cardRefs.current[index] = el;
                }}
                className={`stack-card ${stage.isCurrent ? 'is-current' : ''} ${celebration.stages.includes(stage.id) ? 'stage-done' : ''}`}
                style={{ zIndex: count - index }}
              >
                <div className="stack-info">
                  <div className="stage-top">
                    <span className="stage-number">{index + 1}</span>
                    <span className={`stage-status status-${slug(stage.status)}`}>
                      {stage.status}
                    </span>
                  </div>

                  {stage.isCurrent && <span className="here-tag">You are here</span>}

                  <h3>{stage.name}</h3>
                  <p className="stage-desc">{stage.description}</p>

                  <div className="stage-progress">
                    <div className="bar">
                      <div className="bar-fill" style={{ width: `${stage.progress}%` }} />
                    </div>
                    <strong>{stage.progress}%</strong>
                  </div>
                </div>

                <ul className="stage-skills stack-list">
                  {stage.skills.map((skill) => (
                    <li
                      key={skill.id}
                      className={`road-skill rs-${skill.status} ${skill.isFocus ? 'rs-focus' : ''} ${celebration.unlocked.includes(skill.id) ? 'rs-unlocked' : ''} ${celebration.mastered.includes(skill.id) ? 'rs-mastered' : ''}`}
                      role="button"
                      tabIndex={0}
                      onClick={() => setOpenSkill(skill.id)}
                      onKeyDown={(event) => {
                        if (event.key === 'Enter') setOpenSkill(skill.id);
                      }}
                    >
                      <div className="rs-top">
                        <span className="rs-name">{skill.name}</span>
                        <span className="rs-percent">{skill.progress}%</span>
                      </div>
                      <div className="rs-meta">
                        <span className={`badge badge-${skill.status}`}>
                          {statusLabel[skill.status]}
                        </span>
                        {skill.isFocus && <span className="focus-tag">Next up</span>}
                      </div>
                      <span className="rs-prereq">
                        {prereqNote(skill)} · {skill.videosDone}/{skill.videosTotal} lectures
                      </span>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>

          <div className="stack-dots">
            {stages.map((stage, index) => (
              <button
                key={stage.id}
                ref={(el) => {
                  dotRefs.current[index] = el;
                }}
                className={`stack-dot ${stage.isCurrent ? 'is-here' : ''}`}
                onClick={() => goTo(index)}
                aria-label={`Go to ${stage.name}`}
                title={stage.name}
              />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}