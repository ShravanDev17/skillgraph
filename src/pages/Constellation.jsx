import { useMemo, useState } from 'react';
import { useSkillGraph } from '../context/useSkillGraph';
import SkillPanel from '../components/SkillPanel';

const W = 1200;
const H = 620;
const PAD_X = 110;
const RING = 24;
const CIRC = 2 * Math.PI * RING;

const statusLabel = {
  strong: 'Strong',
  learning: 'Learning',
  gap: 'Gap',
  locked: 'Locked',
};

const coreSize = { strong: 9, learning: 7.5, gap: 6, locked: 4.5 };

function nameLines(name, max = 16) {
  const words = name.split(' ');
  if (name.length <= max || words.length === 1) return [name];
  let best = 1;
  let diff = Infinity;
  for (let i = 1; i < words.length; i++) {
    const a = words.slice(0, i).join(' ').length;
    const b = words.slice(i).join(' ').length;
    if (Math.abs(a - b) < diff) {
      diff = Math.abs(a - b);
      best = i;
    }
  }
  return [words.slice(0, best).join(' '), words.slice(best).join(' ')];
}

function edgePath(a, b) {
  if (a.x === b.x) {
    return `M ${a.x} ${a.y} Q ${a.x + 80} ${(a.y + b.y) / 2} ${b.x} ${b.y}`;
  }
  const dx = (b.x - a.x) * 0.5;
  return `M ${a.x} ${a.y} C ${a.x + dx} ${a.y}, ${b.x - dx} ${b.y}, ${b.x} ${b.y}`;
}

function seeded(seed) {
  let s = seed;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

export default function Constellation() {
  const { career, analysis , celebration } = useSkillGraph();
  const { skills, stages, focus, overall } = analysis;
  const [hoverId, setHoverId] = useState(null);
  const [openSkill, setOpenSkill] = useState(null);

  const layout = useMemo(() => {
    const pos = {};
    stages.forEach((stage, si) => {
      const x =
        stages.length === 1 ? W / 2 : PAD_X + (si * (W - PAD_X * 2)) / (stages.length - 1);
      const n = stage.skills.length;
      const shift = si % 2 === 0 ? -22 : 22;
      stage.skills.forEach((skill, i) => {
        pos[skill.id] = { x, y: H / 2 + 24 + (i - (n - 1) / 2) * 150 + shift };
      });
    });
    return pos;
  }, [stages]);

  const byId = useMemo(() => Object.fromEntries(skills.map((s) => [s.id, s])), [skills]);

  const edges = useMemo(
    () =>
      skills.flatMap((skill) =>
        skill.prereqs.map((pid) => ({ from: pid, to: skill.id, state: byId[pid].effective }))
      ),
    [skills, byId]
  );

  const connected = useMemo(() => {
    if (!hoverId) return null;
    const set = new Set([hoverId]);
    edges.forEach((e) => {
      if (e.from === hoverId) set.add(e.to);
      if (e.to === hoverId) set.add(e.from);
    });
    return set;
  }, [hoverId, edges]);

  const dust = useMemo(() => {
    const rand = seeded(7);
    return Array.from({ length: 70 }, (_, i) => ({
      id: i,
      x: rand() * W,
      y: rand() * H,
      r: 0.5 + rand() * 1.1,
      o: 0.15 + rand() * 0.45,
      d: rand() * 4,
    }));
  }, []);

  const shownId = hoverId ?? (focus ? focus.id : null);
  const shown = shownId ? byId[shownId] : null;
  const dependents = shown ? skills.filter((s) => s.prereqs.includes(shown.id)) : [];

  let prereqLine = '';
  let leadsLine = '';
  if (shown) {
    if (shown.locked) {
      prereqLine = `Locked. Start ${shown.missingPrereqs.join(', ')} first.`;
    } else if (shown.prereqs.length) {
      prereqLine = `Builds on ${shown.prereqs.map((id) => byId[id].name).join(', ')}.`;
    } else {
      prereqLine = 'No prerequisites. A great place to start.';
    }

    if (dependents.length) {
      const names = dependents.slice(0, 3).map((s) => s.name).join(', ');
      const extra = dependents.length > 3 ? ` and ${dependents.length - 3} more` : '';
      leadsLine = `Leads to ${dependents.length} ${dependents.length === 1 ? 'skill' : 'skills'}: ${names}${extra}.`;
    } else {
      leadsLine = 'Nothing builds on this skill. It is a finishing point.';
    }
  }

  return (
    <div className="const">
      <section className="const-head fade-up">
        <span className="pill">Skill constellation</span>
        <h1>
          Your <span className="gradient-text">{career.name}</span> sky
        </h1>
        <p>
          {overall}% complete. Each star is a skill and each line shows what leads to what. Hover
          or tap a star to trace its connections.
        </p>
      </section>
      <p className="const-hint">Swipe sideways to explore the whole sky.</p>
      <div className="const-scroll fade-up delay-1">
        <svg
          className="const-svg"
          viewBox={`0 0 ${W} ${H}`}
          role="group"
          aria-label="Skill constellation"
          onMouseLeave={() => setHoverId(null)}
        >
          <defs>
            <filter id="starGlow" x="-100%" y="-100%" width="300%" height="300%">
              <feGaussianBlur stdDeviation="4" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>

          {dust.map((d) => (
            <circle
              key={d.id}
              className={`dust ${d.id % 4 === 0 ? 'dust-twinkle' : ''}`}
              cx={d.x}
              cy={d.y}
              r={d.r}
              opacity={d.o}
              style={{ '--d': `${d.d}s` }}
            />
          ))}

          {stages.map((stage) => {
            const x = layout[stage.skills[0].id].x;
            const lines = nameLines(stage.name, 18);
            return (
              <g key={stage.id}>
                <line className="const-col" x1={x} y1={82} x2={x} y2={H - 24} />
                {lines.map((line, li) => (
                  <text key={li} className="const-stage-name" x={x} y={26 + li * 16}>
                    {line}
                  </text>
                ))}
                <text className="const-stage-pct" x={x} y={26 + lines.length * 16 + 4}>
                  {stage.progress}%
                </text>
              </g>
            );
          })}

          {edges.map((e) => {
            const active = hoverId && (e.from === hoverId || e.to === hoverId);
            const faded = hoverId && !active;
            return (
              <path
                key={`${e.from}-${e.to}`}
                d={edgePath(layout[e.from], layout[e.to])}
                className={`edge edge-${e.state} ${active ? 'edge-active' : ''} ${faded ? 'edge-faded' : ''} ${celebration.unlocked.includes(e.to) ? 'edge-unlocking' : ''}`}
              />
            );
          })}

          {skills.map((skill, i) => {
            const { x, y } = layout[skill.id];
            const lines = nameLines(skill.name);
            const faded = connected && !connected.has(skill.id);
            return (
              <g
                key={skill.id}
                transform={`translate(${x} ${y})`}
                className={`star star-${skill.status} ${skill.isFocus ? 'star-focus' : ''} ${faded ? 'star-faded' : ''} ${celebration.unlocked.includes(skill.id) ? 'star-unlocked' : ''} ${celebration.mastered.includes(skill.id) ? 'star-mastered' : ''}`}
                style={{ '--d': `${(i * 0.43) % 4}s` }}
                role="button"
                tabIndex={0}
                aria-label={`${skill.name}, ${statusLabel[skill.status]}, ${skill.progress} percent`}
                onPointerEnter={(event) => {
                  if (event.pointerType === 'mouse') setHoverId(skill.id);
                }}
                onFocus={(event) => {
                  if (event.target.matches(':focus-visible')) setHoverId(skill.id);
                }}
                onBlur={() => setHoverId(null)}
                onClick={(event) => {
                  if (event.nativeEvent.pointerType === 'touch' && hoverId !== skill.id) {
                    setHoverId(skill.id);
                  } else {
                    setOpenSkill(skill.id);
                  }
                }}
                onKeyDown={(event) => {
                  if (event.key === 'Enter' || event.key === ' ') {
                    event.preventDefault();
                    setOpenSkill(skill.id);
                  }
                }}
              >
                <circle r="40" fill="transparent" />
                <circle className="star-halo" r="36" />
                {(celebration.unlocked.includes(skill.id) || celebration.mastered.includes(skill.id)) && (
                  <circle className="star-burst" r={RING} />
                )}
                <circle className="star-track" r={RING} />
                <circle
                  className="star-arc"
                  r={RING}
                  strokeDasharray={CIRC}
                  strokeDashoffset={CIRC * (1 - skill.progress / 100)}
                  transform="rotate(-90)"
                />
                {skill.isFocus && <circle className="star-pulse" r={RING} />}
                <circle
                  className="star-core"
                  r={coreSize[skill.status]}
                  filter={skill.status === 'locked' ? undefined : 'url(#starGlow)'}
                />
                {skill.isFocus && (
                  <text className="star-tag" y="-40">
                    NEXT UP
                  </text>
                )}
                {lines.map((line, li) => (
                  <text key={li} className="star-name" y={46 + li * 15}>
                    {line}
                  </text>
                ))}
                <text className="star-pct" y={46 + lines.length * 15 + 2}>
                  {skill.progress}%
                </text>
              </g>
            );
          })}
        </svg>
      </div>

      <div className="const-legend">
        <span className="ld-strong"><i className="legend-dot" />Strong</span>
        <span className="ld-learning"><i className="legend-dot" />Learning</span>
        <span className="ld-gap"><i className="legend-dot" />Gap</span>
        <span className="ld-locked"><i className="legend-dot" />Locked</span>
        <span className="ld-focus"><i className="legend-dot" />Next up</span>
      </div>

      <section className="const-info glass fade-up delay-2">
        {shown ? (
          <>
            <div>
              <span className={`badge badge-${shown.status}`}>{statusLabel[shown.status]}</span>
              <h3>{shown.name}</h3>
              <p>{prereqLine}</p>
              <p>{leadsLine}</p>
            </div>
            <div className="const-info-side">
              <strong>{shown.progress}%</strong>
              <button className="btn btn-ghost btn-sm" onClick={() => setOpenSkill(shown.id)}>
                Open lectures
              </button>
            </div>
          </>
        ) : (
          <p>Hover over a star to see how it connects to the rest of your path.</p>
        )}
      </section>

      {openSkill && <SkillPanel skillId={openSkill} onClose={() => setOpenSkill(null)} />}
    </div>
  );
}